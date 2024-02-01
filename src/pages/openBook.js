import pdfFile from '../files/30ec9662-61f6-4c69-b557-c5def6ecc204.pdf';
import axios from '../api/axios';
import { Viewer } from '@react-pdf-viewer/core'

import '@react-pdf-viewer/core/lib/styles/index.css'

import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import styled from 'styled-components';

import Loader from './loader';





const OpenBook = () => {
  const Book = useSelector((book) => book?.books?.book);
  const [defaultPDFFile, setDefaultPDFFile] = useState(pdfFile);

  setDefaultPDFFile('https://e-libraryrest.samdu.uz/' + Book?.book_File?.originFileUrl)



  return (
    <>
      <PDFContainer>
        <Viewer fileUrl={defaultPDFFile ? defaultPDFFile : pdfFile}  />
      </PDFContainer>
    </>
  );
};


const PDFContainer = styled.div`
  width: 750px;
  margin: 0 auto;
`


export default OpenBook;