#!/usr/bin/env node
import { cpSync } from 'fs'
import { join } from 'path'
const dest = process.argv[2]
cpSync('.', dest, { recursive: true })