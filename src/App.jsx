import React, { useState } from 'react';

function App() {
  // Rasmning ko'rinish holatini boshqarish uchun oddiy state
  const [isImageVisible, setIsImageVisible] = useState(false);

  // Tugma bosilganda rasm holatini o'zgartiradigan funksiya
  const handleShowLogo = () => {
    setIsImageVisible(!isImageVisible);
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      <h1>Mening Ilovam</h1>
      <p>Rasm ko'rish uchun quyidagi tugmani bosing:</p>
      
      {/* Rasmni ko'rsatadigan/yashiradigan yangi tugma (yashil rangda) */}
      <button 
        onClick={handleShowLogo}
        style={{ 
          padding: '12px 24px', 
          cursor: 'pointer', 
          backgroundColor: '#28a745', // Yashil rang, PWA-dan farqlash uchun
          color: 'white', 
          border: 'none', 
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: 'bold',
          marginBottom: '30px',
          transition: 'background-color 0.3s'
        }}
      >
        {isImageVisible ? 'Rasmni yashirish' : 'Rasmni ko\'rsatish'}
      </button>

      {/* Rasm va uning ostidagi tasdiqlovchi matn shartli ravishda ko'rsatiladi */}
      {isImageVisible && (
        <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <img 
            src="/logo.png" 
            alt="Mening Logo"
            style={{
              maxWidth: '300px',
              height: 'auto',
              borderRadius: '12px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
              border: '2px solid #ccc'
            }}
          />
          <p style={{ marginTop: '10px', color: '#555', fontSize: '14px' }}>
            Aynan shu rasm ko'rinmoqda: http://localhost:5173/logo.png
          </p>
        </div>
      )}

      {/* Rasm yashirin bo'lsa ko'rsatiladigan sodda matn */}
      {!isImageVisible && (
        <p style={{ color: '#888', marginTop: '10px' }}>Tugma bosilganda rasm ko'rsatiladi.</p>
      )}
    </div>
  );
}

export default App;