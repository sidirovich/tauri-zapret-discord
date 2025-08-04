import React from 'react';

import { PrimaryButton } from '../shared/components/primary-button';
import { invoke } from '@tauri-apps/api/core';

export const ZapretDiscordPage: React.FC = () => {

    const handleSelectBatFile = (fileName: string) => {
        invoke('run_bat_script', {
            batFileName: fileName,
        })
    }

    return (
        <div className="mx-auto mt-10 mb-10 flex max-w-xs flex-col space-y-4 text-sm leading-6 font-bold text-white">
            <PrimaryButton
                title="general"
                onClick={ () => handleSelectBatFile('general.bat') }
            />
            <PrimaryButton
                title="general ALT"
                onClick={ () => handleSelectBatFile('general_ALT.bat') }
            />
            <PrimaryButton
                title="general ALT2"
                onClick={ () => handleSelectBatFile('general_ALT2.bat') }
            />
            <PrimaryButton
                title="general ALT3"
                onClick={ () => handleSelectBatFile('general_ALT3.bat') }
            />
            <PrimaryButton
                title="general ALT4"
                onClick={ () => handleSelectBatFile('general_ALT4.bat') }
            />
            <PrimaryButton
                title="general ALT5"
                onClick={ () => handleSelectBatFile('general_ALT5.bat') }
            />
            <PrimaryButton
                title="general ALT6"
                onClick={ () => handleSelectBatFile('general_ALT6.bat') }
            />
            <PrimaryButton
                title="general FAKE TLS ALT"
                onClick={ () => handleSelectBatFile('general_FAKE_TLS_ALT.bat') }
            />
            <PrimaryButton
                title="general FAKE TLS AUTO ALT"
                onClick={ () => handleSelectBatFile('general_FAKE_TLS_AUTO_ALT.bat') }
            />
            <PrimaryButton
                title="general FAKE TLS AUTO ALT2"
                onClick={ () => handleSelectBatFile('general_FAKE_TLS_AUTO_ALT2.bat') }
            />
            <PrimaryButton
                title="general FAKE TLS AUTO"
                onClick={ () => handleSelectBatFile('general_FAKE_TLS_AUTO.bat') }
            />
            <PrimaryButton
                title="general FAKE TLS"
                onClick={ () => handleSelectBatFile('general_FAKE_TLS.bat') }
            />
            <PrimaryButton
                title="general МГТС"
                onClick={ () => handleSelectBatFile('general_MGTS.bat') }
            />
            <PrimaryButton
                title="general МГТС2"
                onClick={ () => handleSelectBatFile('general_MGTS2.bat') }
            />
        </div>
    );
};
