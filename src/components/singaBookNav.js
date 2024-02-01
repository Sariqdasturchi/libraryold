import React, { useState } from "react";
import styled from "styled-components";
import { IoMdHeart } from "react-icons/io";
import { Link } from "react-router-dom";
import { IoIosSearch } from "react-icons/io";
import SamduLogo from '../images/navbar-images/logo/samdu.webp'
import { useTranslation } from "react-i18next";




const SingleBookNav = () => {
    const [showdropdown, setShowDropDown] = useState(false);
    const { t } = useTranslation();




    function dropdownShow() {
        setShowDropDown(!showdropdown)
    }

    return (
        <OrderNavBox>
            <OrderNavHeader>
                <h1>
                    <Link to='/'>
                        <img src={SamduLogo} alt="logo" />
                        {t()}
                    </Link>
                </h1>
            </OrderNavHeader>
            <OrderNavSearch>
                <input type="text" placeholder="Kitob nomini yozing..." />
                <button><IoIosSearch /></button>
            </OrderNavSearch>
            <OrderNavActions>
                <div className="fovarite"></div>
                <OrderProfile>
                    <IoMdHeart style={{fontSize: '38px', margin: '0', padding: '0', marginRight: '10px'}} />
                    <button onClick={dropdownShow} className='btn' style={{color: '#fff', fontSize: '38px', outline: 'none', border: 'none', margin: '0', padding: '0', marginTop: '5px'}}><i class='bx bx-user-circle'></i></button>
                    {showdropdown &&
                        <NavDropDownProfile className='profile-dropdown'>
                            <buttun className='btn btn-success w-100 mb-1'>Profile</buttun>
                            <button className='btn btn-success w-100'>Chiqish</button>
                        </NavDropDownProfile>
                    }
                </OrderProfile>
            </OrderNavActions>
        </OrderNavBox>
    )
}


const OrderNavBox = styled.div`
    width: 100%;
    min-height: 40px;
    background-color: #333;
    display: grid;
    grid-template-columns: 3fr 4fr 3fr;
    align-items: center;
    justify-content: center;
    position: fixed;
    top: 0;
    z-index: 100;
`


const OrderNavHeader = styled.div`
    h1 {
        font-size: 18px;
        color: #fff;
        margin: 0;
        padding-left: 20px;

        img {
            width: 60px;
            padding: 5px;
        }
    }

    @media (max-width: 576px) {
        h1 {
            font-size: 10px;

            img {
                display: none;
            }
        }
    }
`

const OrderNavSearch = styled.div`
    display: flex;

    button {
        border: none;
        outline: none;
        padding: 5px 10px;
        border-top-right-radius: 20px;
        border-bottom-right-radius: 20px;
        font-size: 18px;
        transition: 0.5s;
    }

    input {
        width: 90%;
        border: none;
        outline: none;
        border-top-left-radius: 20px;
        border-bottom-left-radius: 20px;
        padding-left: 15px;
        font-size: small;
        transition: 0.5s;
    }

    @media (max-width: 576px) {
        input {
            font-size: 10px;
        }
    }
`


const OrderNavActions = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    justify-content: center;
    align-items: center;
    color: #fff;
`

const OrderProfile = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: end;
    padding-right: 30px;
`

const NavDropDownProfile = styled.div`
    position: absolute;
    width: 100px;
    top: 50px;
    right: 20px;
    border-radius: 8px;
    background-color: #fff;
    padding: 10px;
    box-shadow: 1px 1px 4px 3px rgb(0, 0, 0, 0.1);
`


export default SingleBookNav;