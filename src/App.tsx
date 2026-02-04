import { useState } from 'react'

export const App = () => {
  const [text, setText] = useState('')
  const [result, setResult] = useState('')

  const handleSubmit = () => {
    setResult(`You typed: ${text}`)
  }

  return (
    <div className='min-h-screen flex flex-col items-center justify-center'>
      <h1 data-testid='home-title' className='text-3xl font-bold mb-6'>
        Welcome to Cypress Demo
      </h1>

      <div className='flex gap-2'>
        <input
          data-testid='text-input'
          type='text'
          className='border p-2 rounded'
          placeholder='Type something...'
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          data-testid='submit-btn'
          className='bg-blue-500 text-white px-4 py-2 rounded'
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>

      {result && (
        <p data-testid='result-text' className='mt-4 text-lg font-semibold'>
          {result}
        </p>
      )}
    </div>
  )
}
