import { Program, AnchorProvider, web3 } from '@project-serum/anchor';
import { assert } from 'chai';
import { EmojiKingdom } from '../target/types/emoji_kingdom';

const { SystemProgram } = web3;

describe('emoji-kingdom', () => {
  const provider = AnchorProvider.local();
  const program = new Program<EmojiKingdom>(idl, programId, provider);

  // Test for creating a new emoji kingdom
  it('Creates a new emoji kingdom', async () => {
    const kingdomPDA = await web3.PublicKey.findProgramAddress(
      [Buffer.from('kingdom'), provider.wallet.publicKey.toBuffer()],
      program.programId
    );

    const tx = await program.methods.createKingdom()
      .accounts({
        kingdom: kingdomPDA[0],
        user: provider.wallet.publicKey,
        systemProgram: SystemProgram.programId,
      })
      .rpc();

    const kingdomAccount = await program.account.kingdom.fetch(kingdomPDA[0]);
    assert.equal(kingdomAccount.owner.toString(), provider.wallet.publicKey.toString());
  });

  // Test for adding an emoji
  it('Adds an emoji to the kingdom', async () => {
    const kingdomPDA = await web3.PublicKey.findProgramAddress(
      [Buffer.from('kingdom'), provider.wallet.publicKey.toBuffer()],
      program.programId
    );

    const emojiTx = await program.methods.addEmoji('😊')
      .accounts({
        kingdom: kingdomPDA[0],
        user: provider.wallet.publicKey,
      })
      .rpc();

    const kingdomAccount = await program.account.kingdom.fetch(kingdomPDA[0]);
    assert.include(kingdomAccount.emojis, '😊');
  });

  // Test for error when adding an emoji to a non-existent kingdom
  it('Fails to add an emoji to a non-existent kingdom', async () => {
    const nonExistentKingdomPDA = web3.PublicKey.random();

    try {
      await program.methods.addEmoji('😢')
        .accounts({
          kingdom: nonExistentKingdomPDA,
          user: provider.wallet.publicKey,
        })
        .rpc();
      assert.fail('Expected an error but did not get one');
    } catch (err) {
      assert.include(err.message, 'Account does not exist');
    }
  });

  // Additional tests for updating emojis and other scenarios can be added here
});