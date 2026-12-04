import LetterScene from './LetterScene';
import FinaleScene from './FinaleScene';

/** The last gift: the sealed letter, and once it's opened, "One last thing..." and the ticket. */
export default function GiftScene({ opened, onOpened, onReplay, onBack, onTicket }) {
  return (
    <>
      <LetterScene opened={opened} onOpened={onOpened} />
      {opened && <FinaleScene onReplay={onReplay} onBack={onBack} onTicket={onTicket} />}
    </>
  );
}
