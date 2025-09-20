import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {jwtDecode} from 'jwt-decode'



export  const nextAuthConfig:NextAuthOptions ={
    providers:[
        // credentials
        Credentials({
            name:"Fresh Cart",
            authorize:async function(credentials,req){
                //function that should handle the login process
                //must return =>null , object
                console.log('credentialss',credentials);
                


              const res= await  fetch('https://ecommerce.routemisr.com/api/v1/auth/signin',
                    {method:"post",
                        body:JSON.stringify(credentials),
                        headers:{
                            "content-Type":"application/json"
                        }
                    });
                    const finalResult = await res.json();
                    console.log('finalResult authorize',finalResult);
                    if(finalResult.message =="success"){
                        // const{role,...rest}=finalResult.user;
                        // return rest;
                        const deCodedOgject:{id:string} =jwtDecode(finalResult.token);
                        return {
                           
                            id:deCodedOgject.id,
                            name:finalResult.user.name,
                            email:finalResult.user.email,
                            credentialsToken:finalResult.token,

                        }
                        // return finalResult.user;
                    }
                    
                        return null;

                  
                    
                    
            },
            credentials:{
            email:{label:"User Email:",type:"email",placeholder:"hoda@gmail.com"},
            password:{label:"password",type:"password"},
            
        }

        })
    ],
    pages:{
        signIn:'/login'
    },
    callbacks:{
        
        
        jwt(params){
            console.log('params',params)
            // params.user
            // params.token
            if(params.user){
                params.token.credentialsToken = params.user.credentialsToken;
                params.token.userId = params.user.id;
            }
            return params.token;
        },
        session(params){
            console.log('params',params);
            params.session.user.id = params.token.userId;
            // params.session.ayKey =""
            
          return  params.session
        }
    },
    session:{
        maxAge:  60*60*24
    }
       

   
} 
