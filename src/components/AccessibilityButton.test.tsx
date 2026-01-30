import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AccessibilityButton from './AccessibilityButton';
import { describe, it, expect, vi, beforeEach } from 'vitest';

describe('AccessibilityButton Performance', () => {
  let instantiationCount = 0;

  beforeEach(() => {
    instantiationCount = 0;

    // Mock window.webkitSpeechRecognition
    class MockSpeechRecognition {
      constructor() {
        instantiationCount++;
      }
      continuous = false;
      interimResults = false;
      start = vi.fn();
      stop = vi.fn();
      onresult = null;
    }

    Object.defineProperty(window, 'webkitSpeechRecognition', {
      writable: true,
      value: MockSpeechRecognition,
    });
  });

  it('does not instantiate SpeechRecognition as feature is removed', async () => {
    const user = userEvent.setup();
    render(<AccessibilityButton />);

    // Open the sheet
    const trigger = screen.getByLabelText('Open accessibility settings');
    await user.click(trigger);

    // Verify Voice Commands UI is gone
    const switchControl = screen.queryByLabelText('Voice Commands');
    expect(switchControl).not.toBeInTheDocument();

    const startButton = screen.queryByText('Start Voice Commands');
    expect(startButton).not.toBeInTheDocument();

    // Verify no instantiation of SpeechRecognition occurred
    expect(instantiationCount).toBe(0);
    console.log(`Instantiation count: ${instantiationCount}`);
  });
});
