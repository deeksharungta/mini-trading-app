import { Component, type ReactNode } from 'react';
import { Message } from '@/components/ui/message';
import { posthog } from '@/lib/analytics';

// Shows a message instead of closing the app when a screen crashes. React needs a class for this.
export class CrashGuard extends Component<{ children: ReactNode }, { hasCrashed: boolean }> {
  state = { hasCrashed: false };

  static getDerivedStateFromError() {
    return { hasCrashed: true };
  }

  componentDidCatch(error: Error) {
    posthog?.captureException(error);
  }

  render() {
    if (!this.state.hasCrashed) return this.props.children;
    return (
      <Message
        title="Something went wrong"
        text="This screen stopped working. Trying again usually helps."
        button={{ onPress: () => this.setState({ hasCrashed: false }) }}
      />
    );
  }
}
