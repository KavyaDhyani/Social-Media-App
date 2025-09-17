import React from 'react'
import { useEffect } from 'react'
import { getCurrentUser } from '../apiCalls/authCalls.js'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice.js';

function userCurrentUser() {
    const dispatch = useDispatch();

    useEffect(()=>{
        
        const fetchUser = async () =>{
            try{
                const user =  await getCurrentUser()
                dispatch(setUserData(user))
            }catch(error){
                console.error("Failed to fetch current user: ", error);
            }
        }

        fetchUser();
    })

}

export default userCurrentUser