import React from "react";
import styled from "styled-components";
import { IoIosSearch } from "react-icons/io";
import { IoIosNotifications } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { Link } from "react-router-dom";



const ProfileNav = () => {
    return (
        <div style={{backgroundColor: '#333'}}>
            <ProfileNavBox className="container">
            <ProfileLeft>
                <Link to='/'>
                    <h5>Talaba</h5>
                </Link>
            </ProfileLeft>
            <ProfileRight>
                <ProfileSearch>
                    <input type="text" placeholder="Izlash..." />
                    <button><IoIosSearch /></button>
                </ProfileSearch>
                <ProfileNavButtons>
                    <button><IoIosNotifications /></button>
                    <button><CgProfile /></button>
                </ProfileNavButtons>
            </ProfileRight>
        </ProfileNavBox>
        </div>
    )
}


const ProfileNavBox = styled.div`
    width: 100%;
    min-height: 40px;
    background-color: #333;
    display: grid;
    grid-template-columns: 1fr 8fr;
    color: #fff;
    padding: 10px 0;
`

const ProfileLeft = styled.div`
    width: 100%;
    min-height: 40px;
    display: flex;
    align-items: center;
    padding-left: 10px;

    h5 {
        padding: 0;
        margin: 0;
    }
`


const ProfileRight = styled.div`
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
`

const ProfileSearch = styled.div`
    input {
        width: 300px;
        height: 34px;
        border-top-left-radius: 10px;
        border-bottom-left-radius: 10px;
        border: none;
        outline: none;
        padding: 0;
        margin-top: 1px;
        padding-left: 10px;
    }

    button {
        border: none;
        outline: none;
        border-top-right-radius: 10px;
        border-bottom-right-radius: 10px;
        margin: 0;
        padding: 5px 12px;
        background-color: lightblue;
    }
`


const ProfileNavButtons  = styled.div`
    display: flex;
    align-items: center;
    padding-right: 10px;

    button {
        border: none;
        outline: none;
        padding: 5px 12px;
        margin-right: 5px;
        font-size: 22px;
        border-radius: 50%;
        background-color: lightblue;
        color: #fff;
    }
`


export default ProfileNav;