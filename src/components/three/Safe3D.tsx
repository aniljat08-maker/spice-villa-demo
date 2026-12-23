import { Component, ReactNode, Suspense } from "react";

export default class Safe3D extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return this.props.fallback;
    return <Suspense fallback={<div className="h-full animate-pulse rounded-3xl bg-peach" />}>{this.props.children}</Suspense>;
  }
}
