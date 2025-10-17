import React from 'react';
import d from './Dialogs.module.css';

const Dialogs = () => {
      return (
            <div className={d.Dialogs}>
                  <div className={d.dialogsItem}>
                        <div className={d.dialog}>
                              Dimych
                        </div>
                        <div className={d.dialog}>
                              Andrey
                        </div>
                        <div className={d.dialog}>
                              Sveta
                        </div>
                        <div className={d.dialog}>
                              Sasha
                        </div>
                        <div className={d.dialog}>
                              Viktor
                        </div>
                        <div className={d.dialog}>
                              Valera
                        </div>
                  </div>
                  <div className={d.messages}>
                        <div className={d.message}>Hi</div>
                        <div className={d.message}>How are you</div>
                        <div className={d.message}>Yo</div>
                  </div>
            </div>
      )
}

export default Dialogs;