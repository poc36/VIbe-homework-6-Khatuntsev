import { useState, type SubmitEvent } from 'react';

interface MovieFormProps {
  disabled: boolean;
  onAdd: (title: string) => Promise<void>;
}

export function MovieForm({ disabled, onAdd }: MovieFormProps) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (title.trim() === '') {
      setError('Введите название фильма.');
      return;
    }

    setError('');
    setIsSending(true);
    try {
      await onAdd(title);
      setTitle('');
    } catch {
      setError('Фильм не добавлен. Проверьте, что сервер работает, и попробуйте ещё раз.');
    } finally {
      setIsSending(false);
    }
  }

  return (
    <>
      <form onSubmit={(event) => void handleSubmit(event)}>
        <label>
          Название фильма
          <input value={title} onChange={(event) => {
  setTitle(event.target.value);
  setError('');
}} />
        </label>
        <button disabled={disabled || isSending}>Добавить</button>
      </form>
      {error !== '' && <p role="alert">{error}</p>}
    </>
  );
}
