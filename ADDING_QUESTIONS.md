# Adding More Questions

This guide will help you add more questions to the signup flow.

## Quick Steps

1. **Create a new folder** in `app/` with the question number (e.g., `app/2/`)
2. **Create `page.tsx`** in that folder
3. **Copy the template** below or use `app/1/page.tsx` as a reference
4. **Update the navigation** in the previous question to point to your new question

## Question Page Template

```tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import BackButton from '@/components/BackButton';
import NourishLogo from '@/components/NourishLogo';
import ProgressBar from '@/components/ProgressBar';
import ContinueButton from '@/components/ContinueButton';

export default function Question2Page() {
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedOption) {
      router.push('/3'); // Update this to next question number
    }
  };

  // Calculate progress: current question / total questions
  const progress = 2 / 26; // Example: question 2 out of 26 total

  return (
    <main className="mx-auto flex flex-col items-center">
      <form className="flex min-h-dvh w-full flex-col items-center px-4" onSubmit={handleSubmit}>
        <header className="tall:md:mb-16 z-10 mb-8 self-stretch">
          <div className="my-3 flex h-9 w-full items-center">
            <div className="flex-1">
              <BackButton href="/1" /> {/* Update to previous question */}
            </div>
            <NourishLogo />
            <div className="flex flex-1 justify-end"></div>
          </div>
          <ProgressBar progress={progress} />
        </header>

        <div className="flex w-[680px] max-w-full flex-col items-start duration-500">
          <div className="flex flex-col gap-4">
            <h2 className="font-tobias text-2.5xl whitespace-pre-line tracking-tight sm:text-3xl">
              Your question text here?
            </h2>
          </div>

          <div className="my-4 flex w-full flex-col gap-4">
            <div className="flex flex-col gap-2">
              <div role="group" className="flex flex-col gap-3">
                {/* Add your options here */}
                <label className="shadow-input flex cursor-pointer items-center justify-between rounded-lg border border-neutral-100 bg-white px-4 py-3 transition-colors hover:border-neutral-300 focus-visible:border-neutral-500 [&:has(:checked)]:border-neutral-300 [&:has(:focus-visible)]:border-neutral-500 [&:has(:focus-visible)]:outline-none [&:has(:focus-visible)]:ring-2 [&:has(:focus-visible)]:ring-neutral-500 [&:has(:focus-visible)]:ring-offset-0">
                  <input 
                    className="peer absolute opacity-0" 
                    type="radio" 
                    name="question2"
                    value="option1"
                    checked={selectedOption === 'option1'}
                    onChange={(e) => setSelectedOption(e.target.value)}
                  />
                  Option 1
                  <div className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-orange-500 opacity-0 transition-opacity peer-checked:opacity-100">
                    <div className="object-contain" style={{ width: '16px', height: '16px' }}>
                      <svg width="100%" height="100%" viewBox="0 0 24 24" className="transition-colors fill-white">
                        <path d="M20.0804 4.79978C19.5697 4.35916 18.7934 4.41019 18.3466 4.91375L9.38163 15.0161L6.09756 11.7779C5.61771 11.3048 4.83973 11.3048 4.35988 11.7779C3.88004 12.2511 3.88004 13.0182 4.35988 13.4913L8.57265 17.6451C8.81312 17.8823 9.14249 18.0105 9.48237 17.9993C9.82226 17.9882 10.1423 17.8386 10.3662 17.5863L20.196 6.50936C20.6428 6.0058 20.5911 5.24039 20.0804 4.79978Z"></path>
                      </svg>
                    </div>
                  </div>
                </label>

                {/* Add more options as needed */}
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-auto flex flex-col items-center gap-4 self-stretch pb-4 sm:px-2 md:gap-1.5 md:pb-6">
          <ContinueButton disabled={!selectedOption} />

          <div className="flex w-[680px] max-w-full flex-wrap justify-center py-2">
            <button 
              className="hover:bg-green-100 focus-visible:bg-green-100 flex items-center whitespace-nowrap rounded-full py-1 font-mediumbold transition-colors text-xs bg-green-50 size-fit gap-[6px] border border-green-200 px-3 text-green-600" 
              type="button"
            >
              <div className="object-contain" style={{ width: '16px', height: '16px' }}>
                <svg width="100%" height="100%" viewBox="0 0 24 24" className="transition-colors fill-green-600">
                  <path d="M22.4563 5.22001C22.4457 5.05247 22.3792 4.89333 22.2675 4.76806C22.1557 4.64279 22.0051 4.55864 21.8399 4.52907C17.7852 3.80157 16.0926 3.27563 12.3088 1.56657C12.2117 1.52269 12.1064 1.5 11.9999 1.5C11.8934 1.5 11.7881 1.52269 11.691 1.56657C7.90724 3.27563 6.21459 3.80157 2.1599 4.52907C1.99465 4.55864 1.8441 4.64279 1.73234 4.76806C1.62059 4.89333 1.55409 5.05247 1.54349 5.22001C1.36302 8.08454 1.74787 10.7536 2.68865 13.1531C3.45905 15.1104 4.59919 16.901 6.04677 18.427C8.55318 21.0863 11.2143 22.2413 11.7219 22.4456C11.9023 22.5186 12.104 22.5186 12.2844 22.4456C12.7921 22.2413 15.4532 21.0863 17.9596 18.427C19.4048 16.9004 20.5427 15.1099 21.3111 13.1531C22.2519 10.7536 22.6368 8.08454 22.4563 5.22001ZM16.3157 8.74079L11.1219 14.7408C11.0551 14.8182 10.9733 14.8811 10.8813 14.9256C10.7893 14.9702 10.6892 14.9955 10.5871 15H10.5561C10.3599 15.0001 10.1714 14.9231 10.0311 14.7858L7.7249 12.5264C7.65454 12.4575 7.59845 12.3753 7.55983 12.2847C7.52121 12.1941 7.50081 12.0968 7.49981 11.9983C7.49779 11.7993 7.57488 11.6077 7.71412 11.4656C7.85336 11.3235 8.04334 11.2426 8.24227 11.2405C8.44121 11.2385 8.6328 11.3156 8.7749 11.4549L10.5093 13.1559L15.1827 7.75923C15.3129 7.6088 15.4975 7.51624 15.6959 7.50191C15.8943 7.48758 16.0903 7.55266 16.2407 7.68282C16.3911 7.81298 16.4837 7.99757 16.498 8.19598C16.5123 8.39439 16.4472 8.59036 16.3171 8.74079H16.3157Z"></path>
                </svg>
              </div>
              No-surprise bills with the Nourish Guarantee
            </button>
          </div>

          <div className="flex items-center gap-5 sm:self-start">
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 bg-neutral-100 rounded text-xs">HIPAA</div>
              <div className="px-3 py-1 bg-neutral-100 rounded text-xs">SSL</div>
            </div>
            <p className="mt-0.5 text-xs text-neutral-500">
              All information you share is secure and confidential.
            </p>
          </div>
        </footer>
      </form>
    </main>
  );
}
```

## Different Question Types

### Text Input Question

For questions that require text input instead of radio buttons:

```tsx
const [inputValue, setInputValue] = useState<string>('');

// In the form section:
<input
  type="text"
  value={inputValue}
  onChange={(e) => setInputValue(e.target.value)}
  className="w-full rounded-lg border border-neutral-100 px-4 py-3 transition-colors hover:border-neutral-300 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500"
  placeholder="Enter your answer..."
/>

// Update the button:
<ContinueButton disabled={!inputValue.trim()} />
```

### Multiple Choice (Checkboxes)

For questions where multiple selections are allowed:

```tsx
const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

const toggleOption = (value: string) => {
  setSelectedOptions(prev => 
    prev.includes(value) 
      ? prev.filter(v => v !== value)
      : [...prev, value]
  );
};

// In the form section, use type="checkbox" instead of "radio"
<input 
  type="checkbox"
  checked={selectedOptions.includes('option1')}
  onChange={() => toggleOption('option1')}
/>
```

## Tips

- Keep question text concise and clear
- Use consistent spacing and styling
- Update the progress bar calculation based on total questions
- Test navigation flows before and after adding new questions
- Consider adding data persistence (localStorage or state management) for multi-page forms

