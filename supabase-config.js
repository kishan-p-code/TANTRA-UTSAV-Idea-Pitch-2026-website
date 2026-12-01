// ============================================================================
// PitchCraft (Idea Pitching Lab) 2026 - Supabase & Payment Configuration
// ============================================================================

window.TIMEVERSE_CONFIG = {
    // 1. Event Metadata & Table
    EVENT_NAME: "PitchCraft (Idea Pitching Lab) 2026",
    EVENT_SLUG: "pitchcraft",
    TABLE_NAME: "registrations_pitchcraft",

    // 2. Supabase Project URL & Anon Key
    SUPABASE_URL: "https://qlcylvehghklxofqtcdt.supabase.co",
    SUPABASE_ANON_KEY: "sb_publishable_PsLp6u30ntoXuKUHOW7mHg_7S51_PsB",

    // 3. Storage Bucket Name for payment screenshots
    STORAGE_BUCKET: "payment-screenshots",

    // 4. Team Size & Payment QR / Fee Settings
    TEAM_SIZE_MIN: 2,
    TEAM_SIZE_MAX: 3,
    FEE_PER_PERSON: 50,
    PAYMENT_QR_BY_SIZE: {
        2: "./Qrcode 100.jpeg",
        3: "./Qrcode 150.jpeg"
    },
    PAYMENT_QR_IMAGE_URL: "./Qrcode%20100.jpeg",
    UPI_ID: "kishanprajpati154@okhdfcbank",
    PAYEE_NAME: "Tantra Utsav - PITCHCRAFT",
    REGISTRATION_FEE_TEXT: "2 Members: ₹100 | 3 Members: ₹150",

    // 5. Confirmation Email Settings (EmailJS client-side)
    ORGANIZER_EMAIL: "#tantrautsav26@gmail.com",
    EMAILJS_PUBLIC_KEY: "#1-eWLNdXjKaaWLJ6l",
    EMAILJS_SERVICE_ID: "#tantrautsav26kp@",
    EMAILJS_TEMPLATE_ID: "#template_coknkiq"
};
