import './Settings.css';
import {Link, Routes ,Route ,useNavigate} from 'react-router';

export default function Settings( {dialogRef} ) {

    const styles = {
    background: '#f8f7f0',
    
    width: '15%',
    height: '100%',
    margin: '5px',
    padding: '5px',
    borderRadius: '20px 20px 20px 20px',

    overflow: 'auto',
    
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',   
    flexShrink:'0',
    
    position:'relative',

    userSelect: 'none',
    };

    const navigate = useNavigate();

    return (
        <dialog ref={dialogRef} className="settings-dialog" //ref = settingsRef
            aria-labelledby="settings-title">
            <header className="settings-header">
                <h1 id="settings-title">Settings</h1>

                <button
                    type="button"
                    aria-label="close"
                    onClick={() => dialogRef.current.close()}
                    >
                        X
                    </button>
            </header>
            <div style={{display:'flex', flexDirection:'row', width:'100%', height:'92%'}}>
                <div className='left-side'
                    style={styles}>
                    <style>{`
                    .settings-button {
                        transition: background-color 0.3s ease;
                        width: 100%;
                        height: 28px;
                        border: none;
                        border-radius: 5px;
                        text-align: left;
                        font-size: 16px;

                        background-color: transparent;
                    }
                    .settings-button:hover {
                        background-color: #d3dfdd;
                    }
                `}</style>
                    <button className="settings-button" onClick={() => navigate('/settings/api')}>
                        API
                    </button>
                    <button className="settings-button" onClick={() => navigate('/settings/appearance')}>
                        Appearance
                    </button>
                </div>
                <div className='right-side'
                    style={{
                        background: '#ffffff',
                        width: '80%',
                        height: '100%',
                        margin: '5px',
                        padding: '5px',
                        borderRadius: '20px 20px 20px 20px',
                    }}>
                        <Routes>
                            <Route path="/settings/api" element={<h2>API Settings</h2>} />
                            <Route path="/settings/appearance" element={<h2>Appearance Settings</h2>} />

                        </Routes>
                </div>
            </div>
        </dialog>
    )
}