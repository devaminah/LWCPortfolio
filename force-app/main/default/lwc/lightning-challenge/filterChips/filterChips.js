import { LightningElement } from 'lwc';

const TAGS = ['work', 'home', 'urgent'];

const ITEMS = [
    { id: '1', name: 'Draft proposal', tags: ['work', 'urgent'] },
    { id: '2', name: 'Buy milk', tags: ['home'] },
    { id: '3', name: 'Fix build', tags: ['work'] },
    { id: '4', name: 'Call plumber', tags: ['home', 'urgent'] }
];

export default class Challenge extends LightningElement {
    active = [];

    get chips() {
        // TODO: Give a chip the class 'chip active' while its tag is switched on
        return TAGS.map((tag) => ({
            key: tag,
            tag,
            cssClass: this.active.includes(tag) ? 'chip active' : 'chip'
        }));
    }

    get visibleItems() {
        // TODO: Keep only the items carrying every tag that is currently switched on
        if(this.active.length === 0){ 
            return ITEMS;
        }
        ITEMS.forEach(obj => { 
            console.log(obj);
        });
        return ITEMS.filter((item) => 
            this.active.every((tag) => item.tags.includes(tag))
        );
    }

    get countLabel() {
        // TODO: Report how many items survive the filter out of the full list
        console.log(this.visibleItems.length)
        return `${this.visibleItems.length} of ${ITEMS.length} shown`;
    }

    handleChip(event) {
        // TODO: Switch the clicked tag on when it is off, and off when it is on
        const tag = event?.currentTarget?.dataset?.tag || event?.target?.dataset?.tag;

        if(!tag){ 
            return;
        }

        if(this.active.includes(tag)) { 
            this.active = this.active.filter((active) => activeTag != tag); 
        }else { 
            this.active = [...this.active, tag]; 
        }

    }

    handleClear(event) {
        // TODO: Switch every tag off again
        this.active = [];
    }
}
