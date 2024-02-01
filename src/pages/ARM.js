import React from "react";
import styled from "styled-components";
import Text from "../components/text";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { useTranslation } from "react-i18next";



const ARM = () => {
    const { t } = useTranslation();




    return (
        <ARMBox className="arm">
            <Navbar />
            <div className="container">
                <ARMMain className="arm-main">
                    <ARMHeader className="arm-header" data-aos="zoom-out-right">
                        <h3>{t('ARM')}</h3>
                    </ARMHeader>
                    <hr />
                    <div className="arm-information">
                        <Text delay={0} content={t('ARM1')} />
                        <Text delay={50} content={t('ARM2')} />
                        <Text delay={100} content={t('ARM3')} />
                        <Text delay={150} content={t('ARM4')} />
                        <Text delay={200} content={t('ARM5')} />
                        <Text delay={250} content={t('ARM6')} />
                        <Text delay={300} content={t('ARM7')} />
                        <Text delay={350} content={t('ARM8')} />
                        <Text delay={400} content={t('ARM9')} />
                    </div>
                </ARMMain>
            </div>
            <Footer />
        </ARMBox>
    )
}


const ARMBox = styled.div`
    width: 100%;
    margin-top: 75px;
`

const ARMMain = styled.div`
    padding: 10px;
`

const ARMHeader = styled.div`
    width: 100%;
    
    h3 {
        margin: 0;
        padding: 10px;
    }
`


export default ARM;