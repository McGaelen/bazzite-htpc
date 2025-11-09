// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
  namespace App {
    // interface Error {}
    // interface Locals {}
    interface PageData {
      config: App.HomepageConfig
    }
    // interface PageState {}
    // interface Platform {}

    interface HomepageConfig {
      links: Array<App.HomepageLink>
    }

    interface HomepageLink {
      url: string
      name: string
      faviconUrl?: string
    }
  }

  namespace KSD {
    interface Config {
      features: number
      outputs: Output[]
      screen: Screen
      tabletModeAvailable: boolean
      tabletModeEngaged: boolean
    }

    interface Output {
      brightness: number
      clones: unknown[]
      connected: boolean
      currentModeId: string
      ddcCiAllowed: boolean
      enabled: boolean
      followPreferredMode: boolean
      hdr: boolean
      iccProfilePath: string
      icon: string
      id: number
      maxBpc: number
      modes: OutputMode[]
      name: string
      overscan: number
      pos: Position
      preferredModes: string[]
      priority: number
      replicationSource: number
      rgbRange: number
      rotation: number
      scale: number
      'sdr-brightness': number
      size: Size
      sizeMM: Size
      type: number
      vrrPolicy: number
      wcg: boolean
    }

    interface OutputMode {
      id: string
      name: string
      refreshRate: number
      size: Size
    }

    interface Screen {
      id: number
      maxActiveOutputsCount: number
      currentSize: Size
      maxSize: Size
      minSize: Size
    }

    interface Size {
      height: number
      width: number
    }

    interface Position {
      x: number
      y: number
    }
  }
}

export {}
