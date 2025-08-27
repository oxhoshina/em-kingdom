use anchor_lang::prelude::*;
use crate::state::{Kingdom, Emoji};

#[derive(Accounts)]
pub struct CreateKingdom<'info> {
    #[account(init, payer = user, space = Kingdom::LEN)]
    pub kingdom: Account<'info, Kingdom>,
    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

pub fn create_kingdom(ctx: Context<CreateKingdom>, name: String) -> Result<()> {
    let kingdom = &mut ctx.accounts.kingdom;
    kingdom.name = name;
    kingdom.owner = ctx.accounts.user.key();
    kingdom.emoji_count = 0;

    Ok(())
}