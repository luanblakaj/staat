/* THIS FILE FOLLOWS THE PAYLOAD-GENERATED APP SHELL. */
import config from '@payload-config'
import '@payloadcms/next/css'
import '@fontsource-variable/dosis'
import '@fontsource-variable/source-sans-3'
import type { ServerFunctionClient } from 'payload'
import {
  handleServerFunctions,
  metadata as payloadMetadata,
  RootLayout,
} from '@payloadcms/next/layouts'
import type { ReactNode } from 'react'

import { importMap } from './admin/importMap'
import './payload.css'

export const metadata = {
  ...payloadMetadata,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'),
}

const serverFunction: ServerFunctionClient = async (args) => {
  'use server'
  return handleServerFunctions({ ...args, config, importMap })
}

export default function PayloadLayout({ children }: { children: ReactNode }) {
  return (
    <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>
      {children}
    </RootLayout>
  )
}
