const checkingAccountFundsBase = 0.00
const savingsAccountFundsBase = 0.00
// var checkingAccountFunds = document.getElementById('checkingBalance').innerText
// var savingsAccountFunds = document.getElementById('savingsBalance').innerText
var checkingAccountFunds = checkingAccountFundsBase
var savingsAccountFunds = savingsAccountFundsBase


function fundsBalance() {
    document.getElementById('checkingBalance').innerText = '$' + checkingAccountFunds;
    if (Number(checkingAccountFunds) <= 0) {
        document.getElementById('checkingBalance').style.color = 'red';
    } else {
        document.getElementById('checkingBalance').style.color = 'black';
    }
    document.getElementById('savingsBalance').innerText = '$' + savingsAccountFunds;
    if (Number(savingsAccountFunds) <= 0) {
        document.getElementById('savingsBalance').style.color = 'red';
    } else {
        document.getElementById('savingsBalance').style.color = 'black';
    }
}

function depositFunction() {
    const depositRecipient = document.getElementById('depositRecipient').value
    const depositAmount = document.getElementById('depositAmount').value
    const depositToCheckingAccnt = document.getElementById('depositOption1').value
    const depositToSavingsAccnt = document.getElementById('depositOption2').value
    console.log(depositAmount)
    if (!isNaN(parseFloat(depositAmount))) {

        if (depositRecipient == depositToCheckingAccnt) {
            checkingAccountFunds = +checkingAccountFunds + +parseFloat(depositAmount)
        } else if (depositRecipient == depositToSavingsAccnt) {
            savingsAccountFunds = +savingsAccountFunds + +parseFloat(depositAmount)
        }
        console.log('It is a number!')

        fundsBalance()
    } else{
         alert("Please enter a numerical amount.")
        return
    }
}

function transferFunction() {
    const transferRecipient = document.getElementById('transferRecipient').value
    const transferAmount = document.getElementById('transferAmount').value
    const transferCheckingToSavings = document.getElementById('transferOption1').value
    const transferSavingsToChecking = document.getElementById('transferOption2').value
    const transferCheckingToBob = document.getElementById('transferOption3').value
    const transferSavingsToBob = document.getElementById('transferOption4').value
    if (!isNaN(parseFloat(transferAmount))) {
        if (transferRecipient == transferCheckingToSavings) {
            if (checkingAccountFunds < transferAmount) {
                alert("Error: Not Enough Funds")
                return
            } else {
                checkingAccountFunds = checkingAccountFunds - parseFloat(transferAmount)
                savingsAccountFunds = +savingsAccountFunds + +transferAmount
            }
        } else if (transferRecipient == transferSavingsToChecking) {
            if (savingsAccountFunds < transferAmount) {
                alert("Error: Not Enough Funds")
                return
            } else {
                checkingAccountFunds = +checkingAccountFunds + +transferAmount
                savingsAccountFunds = savingsAccountFunds - parseFloat(transferAmount)
            }
        } else if (transferRecipient == transferCheckingToBob) {
            if (checkingAccountFunds < transferAmount) {
                alert("Error: Not Enough Funds")
                return
            } else {
                checkingAccountFunds = checkingAccountFunds - parseFloat(transferAmount)
            }
        } else if (transferRecipient == transferSavingsToBob) {
            if (savingsAccountFunds < transferAmount) {
                alert("Error: Not Enough Funds")
                return
            } else {
                savingsAccountFunds = savingsAccountFunds - parseFloat(transferAmount)
            }
        }
        fundsBalance()
    } else{
         alert("Please enter a numerical amount.")
        return
    }
}
