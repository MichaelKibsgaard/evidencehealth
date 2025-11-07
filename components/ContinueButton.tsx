import React from 'react';

interface ContinueButtonProps {
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit';
  children?: React.ReactNode;
}

export default function ContinueButton({ 
  disabled = false, 
  onClick, 
  type = 'submit',
  children = 'Continue'
}: ContinueButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`font-mediumbold shadow-button flex h-12 grow items-center justify-center gap-2 whitespace-nowrap rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-2 md:grow-0 bg-orange-500 hover:bg-orange-600 active:bg-orange-600 text-white w-full flex-shrink-0 flex-row-reverse px-12 sm:w-fit sm:min-w-[190px] ${
        disabled ? 'pointer-events-none opacity-50' : ''
      }`}
      data-testid="step-continue-button"
    >
      <div className="object-contain" style={{ width: '18px', height: '18px' }}>
        <svg width="100%" height="100%" viewBox="0 0 24 24" className="transition-colors fill-white">
          <path d="M11.767 4.4545C12.2063 4.01517 12.9187 4.01517 13.358 4.4545L20.108 11.2045C20.5473 11.6438 20.5473 12.3562 20.108 12.7955L13.358 19.5455C12.9187 19.9848 12.2063 19.9848 11.767 19.5455C11.3277 19.1062 11.3277 18.3938 11.767 17.9545L16.5965 13.125H4.6875C4.06618 13.125 3.5625 12.6213 3.5625 12C3.5625 11.3787 4.06618 10.875 4.6875 10.875H16.5965L11.767 6.0455C11.3277 5.60616 11.3277 4.89384 11.767 4.4545Z" />
        </svg>
      </div>
      {children}
    </button>
  );
}

