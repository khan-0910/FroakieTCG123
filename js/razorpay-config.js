// Razorpay Configuration File
// IMPORTANT: Only the Key ID should be here. NEVER put your Key Secret in frontend code!

const RAZORPAY_CONFIG = {
    // Live Mode Key ID (Public - Safe to expose)
    keyId: 'rzp_live_Rn3w5m3jxnc59J',
    
    // Current Mode
    mode: 'live',
    
    // Currency
    currency: 'INR',
    
    // Store Information
    storeName: 'Froakie_TCG\'s Store',
    storeDescription: 'Pokemon Trading Cards Purchase',
    storeLogo: 'https://cdn-icons-png.flaticon.com/512/188/188918.png',
    
    // Theme Color (matches your website theme)
    themeColor: '#e74c3c'
};

// Get current Razorpay Key ID
function getRazorpayKeyId() {
    return RAZORPAY_CONFIG.keyId;
}

// SECURITY NOTE:
// ===============
// Your Key Secret should NEVER be in frontend code!
// Key Secret should only be used on your backend server for:
// - Verifying payment signatures
// - Creating orders
// - Processing refunds
// 
// For a frontend-only setup like this:
// - Payments will work and customers can pay
// - You'll see payments in your Razorpay dashboard
// - However, you won't have signature verification (less secure)
//
// RECOMMENDED: Set up a backend server to handle payment verification
// See Razorpay documentation: https://razorpay.com/docs/payments/server-integration/
