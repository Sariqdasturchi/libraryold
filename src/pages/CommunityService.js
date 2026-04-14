import React from 'react';
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import { useTranslation } from 'react-i18next'; // t funksiyasini olish uchun
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaUserTie, FaClock, FaCheckCircle, FaBookReader } from 'react-icons/fa';

export default function CommunityService() {
  const { t } = useTranslation();

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <div style={{ background: 'linear-gradient(90deg, #1a365d 0%, #2b6cb0 100%)', color: 'white', padding: '60px 20px', textAlign: 'center', marginTop: '50px' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
            {t('community.hero_title')}
        </h1>
        <p style={{ marginTop: '10px', fontSize: '1.1rem', opacity: '0.9' }}>
            {t('community.hero_subtitle')}
        </p>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', fontFamily: 'Arial, sans-serif' }}>
        
        {/* Main Content Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          
          {/* Section 1: Services */}
          <div style={{ background: '#f8fafc', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h2 style={{ color: '#1e40af', borderBottom: '2px solid #1e40af', paddingBottom: '10px' }}>
              <FaBookReader style={{ marginRight: '10px' }} /> {t('community.sections.services_title')}
            </h2>
            <p style={{ lineHeight: '1.6', color: '#475569', margin: '20px 0' }}>
                {t('community.sections.services_desc')}
            </p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={listItemStyle}><FaCheckCircle style={checkIconStyle} /> {t('community.sections.list.membership')}</li>
                <li style={listItemStyle}><FaCheckCircle style={checkIconStyle} /> {t('community.sections.list.halls')}</li>
                <li style={listItemStyle}><FaCheckCircle style={checkIconStyle} /> {t('community.sections.list.e_resources')}</li>
                <li style={listItemStyle}><FaCheckCircle style={checkIconStyle} /> {t('community.sections.list.consulting')}</li>
            </ul>
          </div>

          {/* Section 2: Registration */}
          <div style={{ background: '#ffffff', padding: '30px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h2 style={{ color: '#1e40af', borderBottom: '2px solid #1e40af', paddingBottom: '10px' }}>
                {t('community.sections.reg_title')}
            </h2>
            
            <h4 style={{ marginTop: '20px', color: '#334155' }}>{t('community.sections.docs_required')}</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', margin: '15px 0' }}>
                {/* Hujjatlar ro'yxati */}
                <span style={badgeStyle}>ID / Passport</span>
                <span style={badgeStyle}>3x4 Photo</span>
                <span style={badgeStyle}>Application</span>
            </div>

            <h4 style={{ color: '#334155' }}>{t('community.sections.reg_steps')}</h4>
            <ol style={{ paddingLeft: '20px', color: '#475569' }}>
               <li>{t('community.sections.reg_steps_list.step1')}</li>
               <li>{t('community.sections.reg_steps_list.step2')}</li>
               <li>{t('community.sections.reg_steps_list.step3')}</li>
            </ol>
            <p style={{ marginTop: '15px', fontWeight: 'bold', color: '#ef4444' }}>
                {t('community.sections.validity')}
            </p>
          </div>
        </div>

        {/* Section 3: Rules & Hours */}
        <div style={{ marginTop: '40px', background: '#1e293b', color: 'white', padding: '30px', borderRadius: '12px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3><FaClock style={{ marginRight: '10px' }} /> {t('community.rules.title')}</h3>
              <p>{t('community.rules.work_hours')}</p>
              <p>{t('community.rules.sunday')}</p>
            </div>
            <div style={{ maxWidth: '500px', fontSize: '0.9rem', opacity: '0.8' }}>
              <p>• {t('community.rules.silence')}</p>
              <p>• {t('community.rules.careful')}</p>
              <p>• {t('community.rules.no_food')}</p>
            </div>
          </div>
        </div>

        {/* Contact Table Section */}
        <div style={{ marginTop: '50px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#1e40af' }}>{t('community.contact.title')}</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
              <thead>
                <tr style={{ backgroundColor: '#f1f5f9' }}>
                  <th style={tableHeaderStyle}>{t('community.contact.field')}</th>
                  <th style={tableHeaderStyle}>{t('community.contact.info')}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tableCellStyle}><FaPhoneAlt /> {t('community.contact.phone')}</td>
                  <td style={tableCellStyle}>+99899 944 89 22</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><FaEnvelope /> {t('community.contact.email')}</td>
                  <td style={tableCellStyle}>samduaxborotresursmarkazi@gmail.com</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><FaMapMarkerAlt /> {t('community.contact.address')}</td>
                  <td style={tableCellStyle}>{t('community.contact.address_val')}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><FaUserTie /> {t('community.contact.responsible')}</td>
                  <td style={tableCellStyle}>Suhrob Bozorov</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
      <Footer />
    </>
  );
}

// Qo'shimcha stillar
const tableHeaderStyle = {
  padding: '15px',
  border: '1px solid #e2e8f0',
  textAlign: 'left',
  color: '#475569'
};

const tableCellStyle = {
  padding: '15px',
  border: '1px solid #e2e8f0',
  color: '#1e293b'
};

const listItemStyle = {
  marginBottom: '10px', 
  display: 'flex', 
  alignItems: 'center'
};

const checkIconStyle = {
  color: '#10b981', 
  marginRight: '10px'
};

const badgeStyle = {
    background: '#e0f2fe', 
    color: '#0369a1', 
    padding: '5px 12px', 
    borderRadius: '20px', 
    fontSize: '0.9rem'
};