import {useState} from 'react'
import { Link } from 'react-router-dom'
import { Box , Typography,useTheme } from '@mui/material'
import Flexbetween from '../../components/Flexbetween'
import PixIcon from '@mui/icons-material/Pix';

// type Props = {}

const Navbar = () => {
    const { palette }=useTheme();//useTheme() lets us access the currently active theme
    const [selected , setSelected]=useState("dashboard")
  return (
    <Flexbetween mb="0.25rem" 
    p="0.5rem 0rem" 
    color={palette.grey[300]}>
       <Flexbetween gap="0.75rem">
        <PixIcon sx={{fontSize:"28px"}}/>
        <Typography variant="h4" fontSize="16px">Finanseer</Typography>
        </Flexbetween> 

        <Flexbetween gap="2rem">
            <Box sx={{ "&:hover":{color:palette.primary[100] }}}>
              <Link
               to="/"
               onClick={ () => setSelected("dashboard")}
               style={{
                 color : selected ==="dashboard" ? "inherit":palette.grey[700],textDecoration:"inherit"
               }}>
              Dashboard
              </Link>
            </Box>

            <Box sx={{"&:hover":{color:palette.primary[100]}}}>
              <Link
               to="/predictions"
               onClick={()=>setSelected("predictions")}
               style={{
                 color : selected ==="predictions" ? "inherit" : palette.grey[700], textDecoration:"inherit"
               }}>
              Predictions
              </Link>
            </Box>


        </Flexbetween>
        
    </Flexbetween>


   
  ) 
}

export default Navbar