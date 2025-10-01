class Bank{
    constructor(name){
        this.name = name;
        this.accounts = [];
    }

    getAccounts(){
        return this.accounts;
    }

    addAccount(name,balance){
        const accDetails = {
            name:name,
            balance:balance
        };

        this.accounts.push(accDetails);
    }
}
