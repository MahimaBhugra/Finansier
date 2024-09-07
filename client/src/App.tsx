import { createTheme, ThemeProvider } from "@mui/material/styles"//themeprovider will help in changing the default settings
import { useMemo } from "react"
import { themeSettings } from "./theme"
import { CssBaseline } from "@mui/material"// Css normalization so that it looks same on all browsers,it is a react component
import { BrowserRouter, Route, Routes } from "react-router-dom"//BrowserRouter Uses the HTML5 history API to keep your UI in sync with the URL.refer Geeksforgeeks
import Box from '@mui/material/Box';
import Navbar from "./scenes/navbar"
import Dashboard from "./scenes/dashboard"
import Predictions from "./scenes/predictions"
// import Navbar from "@/scenes/navbar/index.tsx";
//themeprovider can be used to add custom theme
function App() {
 
  const theme =useMemo(()=> createTheme(themeSettings),[])
  return ( <div className="app">
    <BrowserRouter>
    <ThemeProvider theme={theme}>
       
      <CssBaseline/>
      <Box width="100%" padding="1rem 2rem 4rem 2rem">
      <Navbar/>
        <Routes>
          <Route path="/" element={<Dashboard/>}/>
          <Route path="/predictions" element={<Predictions/>}/>
        </Routes>


      </Box>
     
    </ThemeProvider>
    </BrowserRouter>
    </div>
  )
}

export default App
