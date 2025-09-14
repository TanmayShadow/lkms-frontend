import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { useCookies } from "react-cookie";
import {
  MDBContainer,
  MDBCol,
  MDBRow,
  MDBCheckbox
}
  from 'mdb-react-ui-kit';
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import './Login.module.css';
import { Button, FormControl, IconButton, InputAdornment, InputLabel, OutlinedInput, TextField } from '@mui/material';
import { VisibilityOff, Visibility } from '@mui/icons-material';
import { ApiRequestConfig } from '../../types/api.types';
import apiService from '../../utils/apiService';
import { useNavigate } from 'react-router-dom';
import useAuth from '@/hooks/useAuth';
import kshitij from "../../assets/Knowledge.gif"; // Ensure the correct path

export default function Login() {

  const [cookies, setCookie] = useCookies<any>([{ "token": "value" }]);
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isEmailValid, setIsEmailValid] = useState<boolean>(false);
  const [isRememberMeChecked, setIsRememberMeChecked] = useState<boolean>(true);

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoginClicked, setIsLoginClicked] = useState<boolean>(false);
  const decodeToken = useAuth();

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const validateAndSetEmail = (email: string) => {
    setEmail(email);
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    setIsEmailValid(emailRegex.test(email));
  };


  const loginHandle = async () => {
    if (isEmailValid && password.length > 0) {
      setIsLoginClicked(true);
      try {
        const apiRequestConfig: ApiRequestConfig = {
          endpoint: 'api/user/login',
          method: 'POST',
          body: {
            email: email,
            password: password
          },
          headers: {
            "X-RememberMe": isRememberMeChecked.toString()
          }
        }
        const response = await apiService(apiRequestConfig);
        if (response.success) {
          console.log('Login success');
          console.log("Response: ", response.data);
          let d = new Date();
          d.setTime(d.getTime() + (600 * 60 * 1000));
          setCookie("token", response.data.token, { path: "/", expires: d });
          const decodedUserToken =decodeToken;
          console.log("Decoded User Token: ", decodedUserToken);
          console.log("Role ", decodedUserToken?.role);
          if(decodedUserToken?.role.toUpperCase().includes("TEACHER")) {
            navigate("/teacher");
          }
          else if(decodedUserToken?.role.toUpperCase().includes("ADMIN")) {
            navigate("/admin");
          }
          else{
            navigate("/home");
          }
        } else {
          console.log('Login failed');
          toast.error("Login Failed : Invalid Email or Password");
        }
      } catch (error) {
        console.error("Login failed: ", error);
      } finally {
        setIsLoginClicked(false);
      }
    }
  }


  return (
    <MDBContainer fluid className="p-3 my-5">

      <MDBRow>

        <MDBCol col='10' md='6'>
          {/* <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.svg" className="img-fluid" alt="Phone image" /> */}
          <img src={kshitij} className="img-fluid" alt="Phone image" />
        </MDBCol>

        <MDBCol col='4' md='6' style={{marginTop:"6%"}}>

          {/* Email */}
          <FormControl sx={{ m: 1, width: '45ch' }} variant="outlined">
            <TextField
              // Attach reference
              value={email}
              required
              id="outlined-required"
              autoComplete='off'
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
            <InputLabel htmlFor="outlined-adornment-password" shrink={password.length > 0}>Password *</InputLabel>
            <OutlinedInput
              // id="outlined-adornment-password"
              id="outlined-required"
              type={showPassword ? 'text' : 'password'}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus={false}
              inputProps={{
                autoComplete: 'new-password',
                form: {
                  autoComplete: 'off',
                },
              }}
              required
              sx={{
                '&.Mui-focused': {
                  '& .MuiOutlinedInput-notchedOutline': {
                    border: '1 px solid rgba(0, 0, 0, 0.23)',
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
            <MDBCheckbox name='flexCheck' onClick={() => setIsRememberMeChecked(!isRememberMeChecked)} value='rememberMe' id='flexCheckDefault' label='Remember me' defaultChecked={isRememberMeChecked} />
          </FormControl>
          {/* <FormControl sx={{ m: 1, width: '45ch' }} variant="outlined">
            <a href="!#">Forgot password?</a>
          </FormControl> */}
          <FormControl sx={{ m: 1, width: '45ch' }} variant="outlined">
            <Button variant="contained" onClick={() => { loginHandle() }} loading={isLoginClicked}>Login</Button>
          </FormControl>



        </MDBCol>

      </MDBRow>
      <ToastContainer
        position="bottom-left"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </MDBContainer>

  );
}
