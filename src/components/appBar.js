import React, { useState } from "react";
import { FaBookOpen } from "react-icons/fa6";
import { FaCaretDown } from "react-icons/fa";
import { IoMdArrowDropup } from "react-icons/io";
import { GiBookshelf } from "react-icons/gi";
import { SiGitbook } from "react-icons/si";
import { AiFillBook } from "react-icons/ai";
import { GiSpellBook } from "react-icons/gi";
import styled from "styled-components";

const AppBar = () => {
    const [childOpen, setChildOpen] = useState(false);
    const [childOpen1, setChildOpen1] = useState(false);


    function openChildHandler() {
        setChildOpen(!childOpen)
    }

    function openChildHandler1() {
        setChildOpen1(!childOpen1)
    }

    return (
        <AppBarPosition>
            <AppBarBox>
                <AppBarGrid>
                    <AppBarHeader>
                        <h3>Saralash</h3>
                    </AppBarHeader>
                    <AppBarMain>
                        <AppBarTitle>
                            <AppBarMainItemTitle onClick={openChildHandler}>
                                <AppBarMainTitle>
                                    <h3>Katigoryalar</h3>
                                </AppBarMainTitle>
                                <div className="main-icon">
                                    {childOpen ? <IoMdArrowDropup /> : <FaCaretDown />}
                                </div>
                            </AppBarMainItemTitle>
                            {childOpen &&
                                <AppBarChild>
                                    <AppBarChildItem>
                                        <AppBarChildIcon>
                                            <FaBookOpen />
                                        </AppBarChildIcon>
                                        <AppBarChildName>
                                            <h5>Adabiyotlar</h5>
                                        </AppBarChildName>
                                    </AppBarChildItem>
                                    <AppBarChildItem>
                                        <AppBarChildIcon>
                                            <GiBookshelf />
                                        </AppBarChildIcon>
                                        <AppBarChildName>
                                            <h5>Maqolalar</h5>
                                        </AppBarChildName>
                                    </AppBarChildItem>
                                    <AppBarChildItem>
                                        <AppBarChildIcon>
                                            <SiGitbook />
                                        </AppBarChildIcon>
                                        <AppBarChildName>
                                            <h5>Dissertatsiyalar</h5>
                                        </AppBarChildName>
                                    </AppBarChildItem>
                                    <AppBarChildItem>
                                        <AppBarChildIcon>
                                            <AiFillBook />
                                        </AppBarChildIcon>
                                        <AppBarChildName>
                                            <h5>Monografiyalar</h5>
                                        </AppBarChildName>
                                    </AppBarChildItem>
                                    <AppBarChildItem>
                                        <AppBarChildIcon>
                                            <GiSpellBook />
                                        </AppBarChildIcon>
                                        <AppBarChildName>
                                            <h5>Qo'lyozmalar</h5>
                                        </AppBarChildName>
                                    </AppBarChildItem>
                                </AppBarChild>
                            }
                        </AppBarTitle>
                    </AppBarMain>
                    <AppBarMain>
                        <AppBarTitle>
                            <AppBarMainItemTitle onClick={openChildHandler1}>
                                <AppBarMainTitle>
                                    <h3>Kitob malumotlari orqali saralash</h3>
                                </AppBarMainTitle>
                                <div className="main-icon">
                                    {childOpen1 ? <IoMdArrowDropup /> : <FaCaretDown />}
                                </div>
                            </AppBarMainItemTitle>
                            {childOpen1 &&
                                <AppBarChild>
                                    <input className="form-control" type="text" placeholder="Kitob nomini kiriting..." />
                                    <input className="form-control" type="text" placeholder="Kitob tagini kiriting..." />
                                    <input className="form-control" type="text" placeholder="Mualifini kiriting..." />
                                    <input className="form-control" type="text" placeholder="Nashriyot nomini kiriting..." />
                                    <input className="form-control" type="text" placeholder="UDK ni kiriting..." />
                                    <input className="form-control" type="text" placeholder="ISBN ni kiriting..." />
                                    <input className="form-control" type="text" placeholder="Inventor raqamini kiriting..." />
                                    <input className="form-control" type="text" placeholder="Nashr qilin sanasini kiriting..." />
                                    <button className="btn btn-success w-100 mt-2">Saralash</button>
                                </AppBarChild>
                            }
                        </AppBarTitle>
                    </AppBarMain>
                </AppBarGrid>
            </AppBarBox>
        </AppBarPosition>
    )
}


const AppBarBox = styled.div`
    width: 300px;
    height: calc(100vh - 62px);
    background-color: #333;
    position: relative;
    top: 62px;
    color: #fff;
`

const AppBarPosition = styled.div`
    position: fixed;
`

const AppBarGrid = styled.div`
    width: 100%;
`

const AppBarHeader = styled.div`
    width: 100%;
    padding: 10px;

    h3 {
        font-size: 14px;
    }
`

const AppBarMain = styled.div`
    width: 100%;
`

const AppBarTitle = styled.div`
    width: 100%;
    background-color: #444;
    padding: 10px;
    transition: all 0.5s;
`

const AppBarMainItemTitle = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;

    &:hover {
        cursor: pointer;
    }
`

const AppBarMainTitle = styled.div`
    h3 {
        font-size: 14px;
        margin: 0;
    }
`

const AppBarChild = styled.div`
    width: 100%;

    input {
        margin-top: 10px;
    }
`

const AppBarChildItem = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    padding-left: 10px;
    border-radius: 10px;
    transition: all 0.5s;
    
    &:hover {
        background-color: #333;
        cursor: pointer;
    }
`

const AppBarChildIcon = styled.div`
    font-size: 22px;
    margin-right: 10px;
`

const AppBarChildName = styled.div`
    h5 {
        margin: 0;
        padding: 0;
        margin-top: 4px;
        font-size: 13px;
    }
`

export default AppBar;