import React from 'react'
import { useFormStatus } from 'react-dom';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button type='submit' disabled={pending}>
            {pending ? 'Submitting...' : 'Submit'}
        </button>
    );
}

async function handleSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 3000));
}

function DisableButton() {
    return (
        <div>
            <h1>Disable Button while submitting...</h1>
            <form action={handleSubmit}>
                <SubmitButton />
            </form>
        </div>
    )
}

export default DisableButton