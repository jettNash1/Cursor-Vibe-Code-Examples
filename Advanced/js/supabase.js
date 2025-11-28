import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { SUPABASE_CONFIG } from './config.js';

// Initialize Supabase client
export const supabase = createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);

// Helper function to handle Supabase errors
export function handleSupabaseError(error, context = '') {
    console.error(`Supabase error${context ? ` (${context})` : ''}:`, error);
    
    if (error.message) {
        return error.message;
    }
    
    return 'An unexpected error occurred. Please try again.';
}

// Products API
export const productsAPI = {
    // Get all products with optional filtering
    async getAll(filters = {}) {
        let query = supabase
            .from('products')
            .select('*')
            .gt('stock_count', 0)
            .order('created_at', { ascending: false });

        // Apply category filter
        if (filters.category && filters.category !== 'all') {
            query = query.eq('category', filters.category);
        }

        // Apply price range filter
        if (filters.minPrice !== undefined) {
            query = query.gte('price', filters.minPrice);
        }
        if (filters.maxPrice !== undefined) {
            query = query.lte('price', filters.maxPrice);
        }

        // Apply search filter
        if (filters.search) {
            query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
        }

        const { data, error } = await query;

        if (error) {
            throw new Error(handleSupabaseError(error, 'fetching products'));
        }

        return data;
    },

    // Get single product by ID
    async getById(id) {
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            throw new Error(handleSupabaseError(error, 'fetching product'));
        }

        return data;
    },

    // Subscribe to product stock changes
    subscribeToStockChanges(callback) {
        const channel = supabase
            .channel('product-stock-changes')
            .on(
                'postgres_changes',
                {
                    event: 'UPDATE',
                    schema: 'public',
                    table: 'products'
                },
                callback
            )
            .subscribe();

        return channel;
    }
};

// Orders API
export const ordersAPI = {
    // Create a new order with items
    async create(orderData, orderItems) {
        try {
            // 1. Generate tracking code
            const { data: trackingData, error: trackingError } = await supabase
                .rpc('generate_tracking_code');

            if (trackingError) throw trackingError;

            const trackingCode = trackingData;

            // 2. Create gift message if provided
            let giftMessageId = null;
            if (orderData.giftMessage) {
                const { data: messageData, error: messageError } = await supabase
                    .from('gift_messages')
                    .insert({
                        message: orderData.giftMessage,
                        sender_alias: orderData.senderAlias || 'Anonymous'
                    })
                    .select()
                    .single();

                if (messageError) throw messageError;
                giftMessageId = messageData.id;
            }

            // 3. Create order
            const { data: orderResult, error: orderError } = await supabase
                .from('orders')
                .insert({
                    tracking_code: trackingCode,
                    recipient_name: orderData.recipientName,
                    recipient_email: orderData.recipientEmail,
                    recipient_address: orderData.recipientAddress,
                    recipient_city: orderData.recipientCity,
                    recipient_state: orderData.recipientState,
                    recipient_zip: orderData.recipientZip,
                    recipient_country: orderData.recipientCountry || 'USA',
                    gift_message_id: giftMessageId,
                    sender_alias: orderData.senderAlias || 'Anonymous',
                    total_amount: orderData.totalAmount,
                    payment_status: 'pending'
                })
                .select()
                .single();

            if (orderError) throw orderError;

            // 4. Create order items
            const itemsToInsert = orderItems.map(item => ({
                order_id: orderResult.id,
                product_id: item.productId,
                quantity: item.quantity,
                price_at_purchase: item.price
            }));

            const { error: itemsError } = await supabase
                .from('order_items')
                .insert(itemsToInsert);

            if (itemsError) throw itemsError;

            return {
                orderId: orderResult.id,
                trackingCode: trackingCode
            };

        } catch (error) {
            throw new Error(handleSupabaseError(error, 'creating order'));
        }
    },

    // Get order by tracking code
    async getByTrackingCode(trackingCode) {
        const { data, error } = await supabase
            .from('orders')
            .select(`
                *,
                gift_messages (*),
                order_items (
                    *,
                    products (*)
                )
            `)
            .eq('tracking_code', trackingCode.toUpperCase())
            .single();

        if (error) {
            throw new Error(handleSupabaseError(error, 'fetching order'));
        }

        return data;
    },

    // Update order status
    async updateStatus(orderId, status) {
        const { data, error } = await supabase
            .from('orders')
            .update({ status })
            .eq('id', orderId)
            .select()
            .single();

        if (error) {
            throw new Error(handleSupabaseError(error, 'updating order status'));
        }

        return data;
    },

    // Update payment status
    async updatePaymentStatus(orderId, paymentStatus, paymentIntentId = null) {
        const updateData = { payment_status: paymentStatus };
        if (paymentIntentId) {
            updateData.payment_intent_id = paymentIntentId;
        }

        const { data, error } = await supabase
            .from('orders')
            .update(updateData)
            .eq('id', orderId)
            .select()
            .single();

        if (error) {
            throw new Error(handleSupabaseError(error, 'updating payment status'));
        }

        return data;
    }
};

// Gift Messages API
export const giftMessagesAPI = {
    // Validate message length
    validateMessage(message) {
        const maxLength = 200;
        if (message.length > maxLength) {
            return {
                valid: false,
                error: `Message must be ${maxLength} characters or less (currently ${message.length})`
            };
        }
        return { valid: true };
    }
};

