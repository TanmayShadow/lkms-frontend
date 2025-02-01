import React, { useEffect, useRef, useState } from 'react';
import {
  MDBContainer,
  MDBCol,
  MDBRow,
  MDBBtn,
  MDBIcon,
  MDBInput,
  MDBCheckbox
}
  from 'mdb-react-ui-kit';
import 'mdb-react-ui-kit/dist/css/mdb.min.css';

import './Login.module.css';
import { backdropClasses, Button, FormControl, IconButton, InputAdornment, InputLabel, OutlinedInput, TextField } from '@mui/material';
import { VisibilityOff, Visibility } from '@mui/icons-material';

export default function Login() {

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isEmailValid, setIsEmailValid] = useState<boolean>(false);

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoginClicked, setIsLoginClicked] = useState<boolean>(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const validateAndSetEmail = (email: string) => {
    setEmail(email);
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    setIsEmailValid(emailRegex.test(email));
  };

  const loginHandle = () => {
    if (isEmailValid && password.length > 0) {
      setIsLoginClicked(true);
    }
  }


  return (
    <MDBContainer fluid className="p-3 my-5">

      <MDBRow>

        <MDBCol col='10' md='6'>
          <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.svg" className="img-fluid" alt="Phone image" />
        </MDBCol>

        <MDBCol col='4' md='6'>

          {/* Email */}
          <FormControl sx={{ m: 1, width: '45ch' }} variant="outlined">
            <TextField
              // Attach reference
              value={email}
              required
              id="outlined-required"
              label="Email"
              type='email'
              slotProps={{
                inputLabel: { shrink: email.length > 0 }, // Label shrinks only when input has text
              }}
              onChange={(e) => validateAndSetEmail(e.target.value)}
              error={email.length > 0 && !isEmailValid}  // Error only after typing
              autoFocus={false} // Prevents auto selection
            />
          </FormControl>

          {/* password */}
          <FormControl sx={{ m: 1, width: '45ch' }} variant="outlined">
            <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
            <OutlinedInput
              id="outlined-adornment-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus={false}
              required
              sx={{
                '&.Mui-focused': {
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(0, 0, 0, 0.23)' // default border color
                  }
                }
              }}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label={showPassword ? 'hide password' : 'show password'}
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              label="Password"
            />
          </FormControl>




          <FormControl sx={{ m: 1, width: '45ch' }} variant="outlined">
            <MDBCheckbox name='flexCheck' value='rememberMe' id='flexCheckDefault' label='Remember me' defaultChecked />
          </FormControl>
          <FormControl sx={{ m: 1, width: '45ch' }} variant="outlined">
            <a href="!#">Forgot password?</a>
          </FormControl>
          <FormControl sx={{ m: 1, width: '45ch' }} variant="outlined">
            <Button variant="contained" onClick={() => { loginHandle() }} loading={isLoginClicked}>Login</Button>
          </FormControl>



        </MDBCol>

      </MDBRow>

    </MDBContainer>

  );
}
