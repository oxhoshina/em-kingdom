use anchor_lang::prelude::*;

#[account]
pub struct Kingdom {
    pub owner: Pubkey,
    pub name: String,
    pub emoji_count: u64,
    pub created_at: i64,
}

impl Kingdom {
    pub const LEN: usize = 8 + // discriminator
        32 + // owner
        4 + 32 + // name (length + string)
        8 + // emoji_count
        8; // created_at
}