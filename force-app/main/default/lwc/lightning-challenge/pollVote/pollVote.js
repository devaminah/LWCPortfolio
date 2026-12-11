import { LightningElement } from 'lwc';

const OPTIONS = ['Apex', 'LWC', 'Flow'];

export default class Challenge extends LightningElement {
    tallies = [0, 0, 0];

    get rows() {
        return OPTIONS.map((name, i) => ({
            key: name,
            name,
            label: 'Vote ' + name,
            count: this.tallies[i]
        }));
    }

    get totalLabel() {
        // TODO: Add every tally together and return 'Total votes: N'
        return `Total votes: ${this.tallies[0]+this.tallies[1]+this.tallies[2]}`;
    }

    get leaderLabel() {
        // TODO: Return the option with the most votes, or 'None' while nobody has voted
        let result = ''; 

        if(this.tallies[0] === 0 && this.tallies[1] === 0 && this.tallies[2] === 0){ 
            result = 'None';
            return result;
        }else{ 
            result = OPTIONS[this.tallies.indexOf(Math.max(...this.tallies))];
            return  result;
        }
    }

    handleVote(event) {
        const voteName = event.target.dataset.name;
        const index = OPTIONS.indexOf(voteName);
        this.tallies = this.tallies.map((count, i) => (i === index ? count + 1 : count));
    }
}
