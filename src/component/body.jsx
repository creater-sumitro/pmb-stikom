function Body() {
  return (
    <div 
      style={{
        backgroundColor: '#b9f4cb',
        border: '2px solid #e9ecef',
        borderRadius: '12px',
        padding: '2rem',
        margin: '2rem auto',
        maxWidth: '400px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}
    >
      <h3 style={{ color: '#495057', marginBottom: '1rem' }}>Simple Button Box</h3>
      <button 
        style={{
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          padding: '12px 24px',
          fontSize: '16px',
          fontWeight: 'bold',
          borderRadius: '8px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 2px 8px rgba(0,123,255,0.3)'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#0056b3';
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 4px 16px rgba(0,123,255,0.4)';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#007bff';
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 2px 8px rgba(0,123,255,0.3)';
        }}
      >
        Klik Saya!
      </button>
      <p style={{ color: '#6c757d', marginTop: '1rem', fontSize: '14px' }}>
        Tombol box sederhana dengan inline CSS.
      </p>
    </div>
  );
}

export default Body;
