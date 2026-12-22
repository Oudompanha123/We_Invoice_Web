import React from 'react';
import {useConfirm} from "@/hooks/use-confirm";

const Test = () => {

    const [ConfirmDialog, confirm] = useConfirm(
        "Delete this channel?",
        "You are about to delete this channel. This action is irreversible"
    );

    const handleCreate = async () =>{
        const ok = await confirm();

        if(!ok) return;

        console.log('create')
    }

    return (
        <div>
            <ConfirmDialog />
            <button onClick={handleCreate}>Create</button>
        </div>
    );
};

export default Test;
