import { Component } from 'react'

// Keeps the page usable if WebGL is unavailable or the 3D chunk fails to load.
export default class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) console.warn('[Scene] disabled:', error?.message)
  }

  render() {
    if (this.state.failed) return null
    return this.props.children
  }
}
