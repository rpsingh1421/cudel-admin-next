import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // BY DEFAULT, VITE WILL TRY TO START THE DEV SERVER ON PORT 5173. IF THIS PORT IS ALREADY IN USE, IT WILL PROMPT YOU TO CHOOSE ANOTHER PORT OR EXIT.
  // IF YOU WANT TO FORCE VITE TO USE A SPECIFIC PORT (AND NOT PROMPT YOU), YOU CAN SET THE `strictPort` OPTION TO `true`. THIS WAY, IF THE SPECIFIED PORT IS UNAVAILABLE, VITE WILL EXIT WITH AN ERROR INSTEAD OF PROMPTING YOU.
  server: {
    port: 3000,      // change to any port you want
    strictPort: true // optional (explained above)
  }
})
