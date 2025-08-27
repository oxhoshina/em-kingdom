use anchor_lang::prelude::*;
use crate::state::{Emoji, Kingdom};

#[derive(Accounts)]
pub struct UpdateEmoji<'info> {
    #[account(mut)]
    pub emoji: Account<'info, Emoji>,
    pub kingdom: Account<'info, Kingdom>,
    pub authority: Signer<'info>,
}

pub fn update_emoji(ctx: Context<UpdateEmoji>, new_data: String) -> Result<()> {
    let emoji = &mut ctx.accounts.emoji;

    // Ensure the authority is the owner of the emoji
    require!(ctx.accounts.authority.key == emoji.authority, CustomError::Unauthorized);

    // Update the emoji data
    emoji.data = new_data;

    Ok(())
}

#[error]
pub enum CustomError {
    #[msg("Unauthorized access.")]
    Unauthorized,
}