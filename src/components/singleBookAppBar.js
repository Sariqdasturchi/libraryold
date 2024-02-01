import React, { useEffect, useState } from "react";
import { FaBookOpen } from "react-icons/fa6";
import { FaCaretDown } from "react-icons/fa";
import { IoMdArrowDropup } from "react-icons/io";
import { GiBookshelf } from "react-icons/gi";
import { SiGitbook } from "react-icons/si";
import { AiFillBook } from "react-icons/ai";
import { GiSpellBook } from "react-icons/gi";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const SingleBookAppBar = () => {
    const [childOpen, setChildOpen] = useState(false);
    const [childOpen1, setChildOpen1] = useState(false);
    const [bookNameState, setBookNameState] = useState('');
    const [bookTagState, setBookTagState] = useState('');
    const [bookAuthorState, setBookAuthorState] = useState('');
    const [publisherNameState, setPublisherNameState] = useState('');
    const [UDKNameState, setUDKNameState] = useState('');
    const [ISBNNumberState, setISBNNumberState] = useState('');
    const [publisherDateState, setPublisherDateState] = useState('');
    const [number, setNumber] = useState(0);
    const [pages, setPages] = useState(12);
    const [category, setCategory] = useState(4);
    const navigate = useNavigate();
    const { t } = useTranslation();




    function openChildHandler() {
        setChildOpen(!childOpen)
    }

    function openChildHandler1() {
        setChildOpen1(!childOpen1)
    }


    function handleFilter() {
        navigate(`/order-book/?Book_Title=${bookNameState}&tag=${bookTagState}&Book_Author=${bookAuthorState}&Publisher=${publisherNameState}&UDK=${UDKNameState}&ISBN_No=${UDKNameState}&Book_Inventory_No=${ISBNNumberState}&Publish_Date=${publisherDateState}&Category=${1}&pageNumber=${number}&pageSize=${pages}`);
    }


    function handleCategory1() {
        navigate(`/order-book/?Book_Title=${bookNameState}&tag=${bookTagState}&Book_Author=${bookAuthorState}&Publisher=${publisherNameState}&UDK=${UDKNameState}&ISBN_No=${UDKNameState}&Book_Inventory_No=${ISBNNumberState}&Publish_Date=${publisherDateState}&Category=${1}&pageNumber=${number}&pageSize=${pages}`);
    }

    function handleCategory2() {
        navigate(`/order-book/?Book_Title=${bookNameState}&tag=${bookTagState}&Book_Author=${bookAuthorState}&Publisher=${publisherNameState}&UDK=${UDKNameState}&ISBN_No=${UDKNameState}&Book_Inventory_No=${ISBNNumberState}&Publish_Date=${publisherDateState}&Category=${4}&pageNumber=${number}&pageSize=${pages}`);
    }

    function handleCategory3() {
        navigate(`/order-book/?Book_Title=${bookNameState}&tag=${bookTagState}&Book_Author=${bookAuthorState}&Publisher=${publisherNameState}&UDK=${UDKNameState}&ISBN_No=${UDKNameState}&Book_Inventory_No=${ISBNNumberState}&Publish_Date=${publisherDateState}&Category=${3}&pageNumber=${number}&pageSize=${pages}`);
    }

    function handleCategory4() {
        navigate(`/order-book/?Book_Title=${bookNameState}&tag=${bookTagState}&Book_Author=${bookAuthorState}&Publisher=${publisherNameState}&UDK=${UDKNameState}&ISBN_No=${UDKNameState}&Book_Inventory_No=${ISBNNumberState}&Publish_Date=${publisherDateState}&Category=${2}&pageNumber=${number}&pageSize=${pages}`);
    }

    function handleCategory5() {
        navigate('/');
    }


    return (
        <AppBarPosition>
            <AppBarBox>
                <AppBarGrid>
                    <AppBarHeader>
                        <h3>{t('SORT')}</h3>
                    </AppBarHeader>
                    <AppBarMain>
                        <AppBarTitle>
                            <AppBarMainItemTitle onClick={openChildHandler}>
                                <AppBarMainTitle>
                                    <h3>{t('CATEGORY')}</h3>
                                </AppBarMainTitle>
                                <div className="main-icon">
                                    {childOpen ? <IoMdArrowDropup /> : <FaCaretDown />}
                                </div>
                            </AppBarMainItemTitle>
                            {childOpen &&
                                <AppBarChild>
                                    <AppBarChildItem onClick={() => {setCategory(1); handleCategory1()}}>
                                        <AppBarChildIcon>
                                            <FaBookOpen />
                                        </AppBarChildIcon>
                                        <AppBarChildName>
                                            <h5>{t('BOOKS')}</h5>
                                        </AppBarChildName>
                                    </AppBarChildItem>
                                    <AppBarChildItem onClick={() => {setCategory(1); handleCategory2()}}>
                                        <AppBarChildIcon>
                                            <GiBookshelf />
                                        </AppBarChildIcon>
                                        <AppBarChildName>
                                            <h5>{t('ARTICLES')}</h5>
                                        </AppBarChildName>
                                    </AppBarChildItem>
                                    <AppBarChildItem onClick={() => {setCategory(1); handleCategory3()}}>
                                        <AppBarChildIcon>
                                            <SiGitbook />
                                        </AppBarChildIcon>
                                        <AppBarChildName>
                                            <h5>{t('DISSERTATIONS')}</h5>
                                        </AppBarChildName>
                                    </AppBarChildItem>
                                    <AppBarChildItem onClick={() => {setCategory(1); handleCategory4()}}>
                                        <AppBarChildIcon>
                                            <AiFillBook />
                                        </AppBarChildIcon>
                                        <AppBarChildName>
                                            <h5>{t('MONOGRAPHS')}</h5>
                                        </AppBarChildName>
                                    </AppBarChildItem>
                                    <AppBarChildItem onClick={handleCategory5}>
                                        <AppBarChildIcon>
                                            <GiSpellBook />
                                        </AppBarChildIcon>
                                        <AppBarChildName>
                                            <h5>{t('MANUSCRIPTS')}</h5>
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
                                    <h3>{t('FILTER')}</h3>
                                </AppBarMainTitle>
                                <div className="main-icon">
                                    {childOpen1 ? <IoMdArrowDropup /> : <FaCaretDown />}
                                </div>
                            </AppBarMainItemTitle>
                            {childOpen1 &&
                                <AppBarChild>
                                    <input onChange={(e) => setBookNameState(e.target.value)} type="text" placeholder="Kitob nomini kiriting..." />
                                    <input onChange={(e) => setBookTagState(e.target.value)} id="book_tag" type="text" placeholder="Kitob tagini kiriting..." />
                                    <input onChange={(e) => setBookAuthorState(e.target.value)} id="book_author" type="text" placeholder="Mualifini kiriting..." />
                                    <input onChange={(e) => setPublisherNameState(e.target.value)} id="publisher_name" type="text" placeholder="Nashriyot nomini kiriting..." />
                                    <input onChange={(e) => setUDKNameState(e.target.value)} id="UDK_name" type="text" placeholder="UDK ni kiriting..." />
                                    <input onChange={(e) => setISBNNumberState(e.target.value)} id="ISBN_number" type="text" placeholder="ISBN ni kiriting..." />
                                    <input onChange={(e) => setPublisherDateState(e.target.value)} id="publisher_data" type="text" placeholder="Nashr qilin sanasini kiriting..." />
                                    <button onClick={handleFilter}>{t('SORT')}</button>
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

    @media (max-width: 576px) {
        display: none;
    }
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
        outline: none;
        padding: 3px 3px 3px 5px;
        width: 100%;
        font-size: small;
        border-radius: 5px;
        border: none;
    }

    button {
        border: none;
        outline: none;
        border-radius: 10px;
        width: 100%;
        margin-top: 10px;
        padding: 5px 8px;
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

export default SingleBookAppBar;