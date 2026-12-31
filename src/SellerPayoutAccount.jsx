import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import "./SellerPayoutAccount.css";

const API_URL = "https://cast-mind-socials-backend-1.onrender.com";

function SellerPayoutAccount() {
    const [banks, setBanks] = useState([]);
    const [selectedBankCode, setSelectedBankCode] = useState("");
    const [selectedBankName, setSelectedBankName] = useState("");
    const [accountNumber, setAccountNumber] = useState("");

    const [accountName, setAccountName] = useState("");
    const [payoutDetails, setPayoutDetails] = useState(null);

    const [loadingBanks, setLoadingBanks] = useState(true);
    const [verifying, setVerifying] = useState(false);
    const [saving, setSaving] = useState(false);

    const token = localStorage.getItem("token");

    // Load available banks and saved account
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [banksResponse, accountResponse] = await Promise.all([
                    fetch(`${API_URL}/api/payments/banks`, {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }),
                    fetch(`${API_URL}/api/payments/payout-account`, {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }),
                ]);

                const banksData = await banksResponse.json();
                const accountData = await accountResponse.json();

                if (!banksResponse.ok) {
                    throw new Error(banksData.message || "Unable to load banks");
                }

                if (!accountResponse.ok) {
                    throw new Error(accountData.message || "Unable to load saved account");
                }

                setBanks(banksData.banks || []);
                setPayoutDetails(accountData.payoutDetails || null);

            } catch (error) {
                toast.error(error.message || "Something went wrong");
            } finally {
                setLoadingBanks(false);
            }
        };

        if (token) {
            fetchData();
        } else {
            setLoadingBanks(false);
            toast.error("Please log in first");
        }
    }, [token]);

    // Verify bank account
    const verifyAccount = async () => {
        if (!selectedBankCode || !accountNumber) {
            return toast.error("Select a bank and enter your account number");
        }

        if (!/^\d{10}$/.test(accountNumber)) {
            return toast.error("Account number must contain 10 digits");
        }

        setVerifying(true);
        setAccountName("");

        try {
            const response = await fetch(
                `${API_URL}/api/payments/resolve-bank-account`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        accountNumber,
                        bankCode: selectedBankCode,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Account verification failed");
            }

            setAccountName(data.accountName);
            toast.success("Account verified successfully");

        } catch (error) {
            toast.error(error.message);
        } finally {
            setVerifying(false);
        }
    };

    // Save verified bank account
    const saveAccount = async () => {
        if (!accountName || !selectedBankCode || !accountNumber) {
            return toast.error("Verify your account before saving");
        }

        setSaving(true);

        try {
            const response = await fetch(
                `${API_URL}/api/payments/register-payout-account`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        accountNumber,
                        bankCode: selectedBankCode,
                        bankName: selectedBankName,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to save bank account");
            }

            setPayoutDetails(data.payoutDetails);
            setAccountNumber("");
            setAccountName("");
            setSelectedBankCode("");
            setSelectedBankName("");

            toast.success("Bank account saved successfully");

        } catch (error) {
            toast.error(error.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <section className="seller-payout-section">

            <div className="payout-heading">
                <h2>Bank Account</h2>
                <p>
                    Add your bank account to receive payments from your sales.
                </p>
            </div>

            {payoutDetails ? (
                <div className="saved-bank-card">
                    <div className="saved-bank-top">
                        <div>
                            <h3>{payoutDetails.bankName}</h3>
                            <span>Verified payout account</span>
                        </div>

                        <span className="verified-label">Verified</span>
                    </div>

                    <div className="saved-bank-details">
                        <p>Account Name</p>
                        <h4>{payoutDetails.accountName}</h4>

                        <p>Account Number</p>
                        <h4>
                            **** **** {payoutDetails.accountNumberLast4}
                        </h4>
                    </div>

                    <p className="bank-security-note">
                        Your account details are securely saved.
                    </p>
                </div>
            ) : (
                <div className="payout-form">

                    <h3>Add a Bank Account</h3>

                    {loadingBanks ? (
                        <p>Loading banks...</p>
                    ) : (
                        <>
                            <label>Select Bank</label>

                            <select
                                value={selectedBankCode}
                                onChange={(e) => {
                                    const bank = banks.find(
                                        (item) => item.code === e.target.value
                                    );

                                    setSelectedBankCode(e.target.value);
                                    setSelectedBankName(bank?.name || "");
                                    setAccountName("");
                                }}
                            >
                                <option value="">Choose your bank</option>

                                {banks.map((bank) => (
                                    <option
                                        key={bank.code}
                                        value={bank.code}
                                    >
                                        {bank.name}
                                    </option>
                                ))}
                            </select>

                            <label>Account Number</label>

                            <input
                                type="text"
                                inputMode="numeric"
                                maxLength="10"
                                placeholder="Enter your 10-digit account number"
                                value={accountNumber}
                                onChange={(e) => {
                                    setAccountNumber(
                                        e.target.value.replace(/\D/g, "")
                                    );
                                    setAccountName("");
                                }}
                            />

                            <button
                                type="button"
                                className="verify-bank-btn"
                                onClick={verifyAccount}
                                disabled={verifying}
                            >
                                {verifying ? "Verifying..." : "Verify Account"}
                            </button>

                            {accountName && (
                                <div className="verified-account">
                                    <span>Account Name</span>
                                    <h4>{accountName}</h4>
                                </div>
                            )}

                            {accountName && (
                                <button
                                    type="button"
                                    className="save-bank-btn"
                                    onClick={saveAccount}
                                    disabled={saving}
                                >
                                    {saving ? "Saving..." : "Save Bank Account"}
                                </button>
                            )}
                        </>
                    )}
                </div>
            )}

        </section>
    );
}

export default SellerPayoutAccount;