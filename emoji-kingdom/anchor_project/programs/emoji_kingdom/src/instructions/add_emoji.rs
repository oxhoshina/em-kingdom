use anchor_lang::prelude::*;
use crate::state::{Emoji, Kingdom};

#[derive(Accounts)]
pub struct AddEmoji<'info> {
    #[account(mut)]
    pub kingdom: Account<'info, Kingdom>,
    #[account(init, payer = user, space = Emoji::LEN)]
    pub emoji: Account<'info, Emoji>,
    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

pub fn handler(ctx: Context<AddEmoji>, emoji_data: String) -> Result<()> {
    let emoji = &mut ctx.accounts.emoji;
    emoji.data = emoji_data;
    emoji.kingdom = ctx.accounts.kingdom.key();
    emoji.bump = *ctx.bumps.get("emoji").unwrap();

    Ok(())
}