import './Settings.css';

export default function Settings( {dialogRef} ) {

    const styles = {
    background: '#f8f7f0',
    
    width: '15%',
    height: '92%',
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

            <div className='left-side'
                style={styles}>
                <style>{`
                .settings-button {
                    transition: background-color 0.3s ease;
                    width: 100%;
                    height: 25px;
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
                <button class="settings-button">API</button>
                <button class="settings-button">Appearance</button>
                <button class="settings-button">Notifications</button>
                
            </div>
        </dialog>
    )
}