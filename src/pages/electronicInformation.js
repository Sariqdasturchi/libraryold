import React from "react";
import styled from "styled-components";
import Text from "../components/text";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { useTranslation } from "react-i18next";



const ElectronicInformation = () => {
    const { t } = useTranslation();




    return (
        <ARMBox className="arm">
            <Navbar />
            <div className="container">
                <ARMMain className="arm-main">
                    <ARMHeader className="arm-header" data-aos="zoom-out-right">
                        <h3>{t('ELECTRONIC_INFORMATION')}</h3>
                    </ARMHeader>
                    <hr />
                    <div className="arm-information">
                        <Text delay={0} content={t('ELECTRONIC_INFORMATION1')} />
                        <Text delay={50} content={t('ELECTRONIC_INFORMATION2')} />
                        <Text delay={100} content={t('ELECTRONIC_INFORMATION3')} />
                        <Text delay={150} content={t('ELECTRONIC_INFORMATION4')} />
                        <Text delay={200} content={t('ELECTRONIC_INFORMATION5')} />
                        <Text delay={250} content={t('ELECTRONIC_INFORMATION6')} />
                        <Text delay={300} content={t('ELECTRONIC_INFORMATION7')} />
                        <Text delay={350} content={t('ELECTRONIC_INFORMATION8')} />
                        <Text delay={400} content={t('ELECTRONIC_INFORMATION9')} />
                        <Text delay={450} content={t('ELECTRONIC_INFORMATION10')} />
                        <Text delay={500} content={t('ELECTRONIC_INFORMATION11')} />
                        <Text delay={550} content={t('ELECTRONIC_INFORMATION12')} />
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


export default ElectronicInformation;