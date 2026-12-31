import "./BankAccountVerification.css";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

const API_URL =
    "https://cast-mind-socials-backend-1.onrender.com/api";

function BankAccountVerification() {
    const [banks, setBanks] = useState([]);
    const [bankCode, setBankCode] = useState("");
    const [bankName, setBankName] = useState("");
    const [accountNumber, setAccountNumber] = useState("");
    const [accountName, setAccountName] = useState("");
    const [isLoadingBanks, setIsLoadingBanks] = useState(true);
    const [isResolving, setIsResolving] = useState(false);

    const submittingRef = useRef(false);

    // Get authentication token
    const token = localStorage.getItem("token");

    // Fetch banks when component loads
    useEffect(() => {
        const fetchBanks = async () => {
            try {
                const response = await fetch(`${API_URL}/payments/banks`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to load banks");
                }

                setBanks(data.banks || []);

            } catch (error) {
                toast.error(error.message);
            } finally {
                setIsLoadingBanks(false);
            }
        };

        if (token) {
            fetchBanks();
        } else {
            setIsLoadingBanks(false);
            toast.error("Please log in first.");
        }
    }, [token]);

    const handleBankChange = (e) => {
        const selectedCode = e.target.value;
        const selectedBank = banks.find(
            (bank) => String(bank.code) === selectedCode
        );

        setBankCode(selectedCode);
        setBankName(selectedBank?.name || "");
        setAccountName("");
    };

    const handleResolveAccount = async (e) => {
        e.preventDefault();

        if (submittingRef.current) return;

        if (!bankCode) {
            toast.error("Please select your bank.");
            return;
        }

        if (!/^\d{10}$/.test(accountNumber)) {
            toast.error("Enter a valid 10-digit account number.");
            return;
        }

        submittingRef.current = true;
        setIsResolving(true);
        setAccountName("");

        try {
            const response = await fetch(
                `${API_URL}/payments/resolve-bank-account`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        accountNumber,
                        bankCode,
                    }),
                }
            );

            const data = await response.json();

            if (response.status === 429) {
                toast.error(
                    data.message ||
                    "Too many attempts. Please try again after 15 minutes."
                );
                return;
            }

            if (response.status === 401) {
                toast.error("Your session has expired. Please log in again.");
                return;
            }

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to verify bank account."
                );
            }

            setAccountName(data.accountName);
            setAccountNumber(data.accountNumber);

            toast.success("Bank account verified successfully.");

        } catch (error) {
            toast.error(error.message || "Something went wrong.");
        } finally {
            submittingRef.current = false;
            setIsResolving(false);
        }
    };

    return (
        <div className="bank-verification-container">
            <div className="bank-verification-card">

                <h2>Verify Bank Account</h2>

                <p>
                    Enter your bank details to verify your account
                    before registering your payout account.
                </p>

                <form onSubmit={handleResolveAccount}>

                    <label>Select Bank</label>

                    <select
                        value={bankCode}
                        onChange={handleBankChange}
                        disabled={isLoadingBanks || isResolving}
                        required
                    >
                        <option value="">
                            {isLoadingBanks
                                ? "Loading banks..."
                                : "Choose your bank"}
                        </option>

                        {banks.map((bank) => (
                            <option
                                key={bank.id || bank.code}
                                value={String(bank.code)}
                            >
                                {bank.name}
                            </option>
                        ))}
                    </select>

                    <label>Account Number</label>

                    <input
                        type="text"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="Enter 10-digit account number"
                        value={accountNumber}
                        onChange={(e) => {
                            setAccountNumber(
                                e.target.value.replace(/\D/g, "").slice(0, 10)
                            );
                            setAccountName("");
                        }}
                        disabled={isResolving}
                        required
                    />

                    <button
                        type="submit"
                        disabled={isResolving || isLoadingBanks}
                    >
                        {isResolving
                            ? "Verifying..."
                            : "Verify Bank Account"}
                    </button>

                </form>

                {accountName && (
                    <div className="verified-account">
                        <span>Account Verified</span>
                        <h3>{accountName}</h3>
                        <p>{accountNumber}</p>
                    </div>
                )}

            </div>
        </div>
    );
}

export default BankAccountVerification;
