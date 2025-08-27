use anchor_lang::prelude::*;

#[account]
pub struct Emoji {
    pub id: u64,
    pub name: String,
    pub kingdom_id: Pubkey,
    pub creator: Pubkey,
    pub created_at: i64,
}

impl Emoji {
    pub const LEN: usize = 8 + // discriminator
        8 + // id
        4 + 32 + // name (length + string)
        32 + // kingdom_id
        32 + // creator
        8; // created_at
}