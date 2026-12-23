import { Component, type ReactNode } from 'react';
import { Message } from '@/components/shared/message';

// Shows a message instead of closing the app when a screen crashes. React needs a class for this.
export class CrashGuard extends Component<{ children: ReactNode }, { hasCrashed: boolean }> {
  state = { hasCrashed: false };

  static getDerivedStateFromError() {
    return { hasCrashed: true };
  }

  render() {
    if (!this.state.hasCrashed) return this.props.children;
    return (
      <Message
        title="Something went wrong"
        text="This screen stopped working. Trying again usually helps."
        button={{ label: 'Try again', onPress: () => this.setState({ hasCrashed: false }) }}
      />
    );
  }
}
