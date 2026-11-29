
import { useCallback, useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

const API_URL = "https://hkaarwaanreact-lyeo.onrender.com/api/certificates";

export default function VerifyCertificate() {
  const [serial, setSerial] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Certificate Verification Function
  const verifyCertificate = useCallback(async (serialValue) => {
    if (!serialValue.trim()) {
      setError("Please enter certificate serial number.");
      setCertificate(null);
      return;
    }

    setLoading(true);
    setError("");
    setCertificate(null);

    try {
      const response = await fetch(
        `${API_URL}/${encodeURIComponent(serialValue.trim())}`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Certificate not found.");
      }

      setCertificate(data.certificate);
    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  }, []);

  // QR Scan URL se Automatic Verification
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serialFromQR = params.get("serial");

    if (serialFromQR) {
      setSerial(serialFromQR);
      verifyCertificate(serialFromQR);
    }
  }, [verifyCertificate]);

  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    verifyCertificate(serial);
  };

  // QR Verification URL
  const verificationURL = certificate
    ? `${window.location.origin}/verify-certificate?serial=${encodeURIComponent(
        certificate.CERTIFICATEID
      )}`
    : "";

  // QR Download
  const downloadQR = () => {
    const svg = document.getElementById("certificate-qr");

    if (!svg || !certificate) return;

    const svgData = new XMLSerializer().serializeToString(svg);

    const blob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${certificate.CERTIFICATEID}-QR.svg`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <main className="relative z-0 min-h-screen w-full overflow-x-hidden bg-white px-4 pb-12 pt-28 text-slate-900 sm:pt-32">
      <div className="mx-auto w-full max-w-3xl">

        {/* Page Heading */}
        <header className="mb-9 text-center">
          <h1 className="text-3xl font-extrabold tracking-wider text-amber-600 sm:text-4xl">
            KAARWAA.N...
          </h1>

          <h2 className="mt-3 text-2xl font-bold text-slate-800 sm:text-3xl">
            Certificate Verification
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            Verify the authenticity of your certificate issued by KAARWAA.N...
          </p>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-amber-500" />
        </header>

        {/* Verification Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_35px_rgba(0,0,0,0.07)] sm:p-9">

          <div className="mb-7">
            <h3 className="text-xl font-bold text-slate-800">
              Verify Your Certificate
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Please enter your certificate serial number to check its validity.
            </p>
          </div>

          {/* Verification Form */}
          <form onSubmit={handleSubmit}>
            <label
              htmlFor="certificateSerial"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Certificate Serial Number
            </label>

            <input
              id="certificateSerial"
              type="text"
              value={serial}
              onChange={(e) => setSerial(e.target.value)}
              placeholder="Enter certificate ID (e.g. KWA78911811A)"
              autoComplete="off"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
            />

            <button
              type="submit"
              disabled={loading}
              className="mt-5 w-full rounded-xl bg-amber-500 px-5 py-3.5 font-bold text-white shadow-sm transition duration-200 hover:bg-amber-600 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Verifying Certificate..." : "Verify Certificate"}
            </button>
          </form>

          {/* Error Message */}
          {error && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Verified Certificate */}
          {certificate && (
            <div className="mt-7 rounded-xl border border-green-200 bg-green-50 p-5 sm:p-6">

              {/* Profile Image - Sabse Upar */}
              <div className="mb-6 flex justify-center">
                {certificate.IMAGE ? (
                  <img
                    src={certificate.IMAGE}
                    alt={certificate.NAME || "Certificate Holder"}
                    className="h-36 w-36 rounded-full border-4 border-white object-cover shadow-md"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <p className="text-sm text-slate-500">
                    Profile image not uploaded.
                  </p>
                )}
              </div>

              {/* Success Heading */}
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-xl font-bold text-green-700">
                  ✓
                </div>

                <div>
                  <h3 className="font-bold text-green-700">
                    Certificate Verified
                  </h3>

                  <p className="text-xs text-green-600">
                    This certificate is valid.
                  </p>
                </div>
              </div>

              {/* Certificate Details */}
              <div className="space-y-4 text-sm">
                <Detail
                  label="Certificate ID"
                  value={certificate.CERTIFICATEID}
                />

                <Detail
                  label="Name"
                  value={certificate.NAME}
                />

                <Detail
                  label="Father"
                  value={certificate.FATHER}
                />

                <Detail
                  label="College"
                  value={certificate.COLLEGE}
                />

                <Detail
                  label="Position"
                  value={certificate.POSITION}
                />

                <Detail
                  label="Session"
                  value={certificate.SESSION}
                />

                <Detail
                  label="Verified By"
                  value={certificate.VERIFIEDBY}
                />

                <Detail
                  label="Email"
                  value={certificate.EMAIL}
                />

                <Detail
                  label="Working in KAARWAA.N"
                  value={certificate.WORKINKWA}
                />
              </div>

              {/* Original Certificate Image */}
              {certificate.CERTIFICATEIMAGE && (
                <div className="mt-7 border-t border-green-200 pt-6">
                  <h4 className="mb-4 font-bold text-slate-800">
                    Original Certificate
                  </h4>

                  <img
                    src={certificate.CERTIFICATEIMAGE}
                    alt="Original Certificate"
                    className="w-full rounded-xl border border-slate-200 bg-white"
                  />
                </div>
              )}

              {/* QR Code Section */}
              <div className="mt-8 border-t border-green-200 pt-7 text-center">
                <h3 className="text-lg font-bold text-slate-800">
                  Certificate QR Code
                </h3>

                <p className="mb-5 mt-2 text-sm text-slate-500">
                  Scan this QR code to verify this certificate.
                </p>

                <div className="inline-block rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <QRCodeSVG
                    id="certificate-qr"
                    value={verificationURL}
                    size={200}
                    level="H"
                    includeMargin
                  />
                </div>

                <p className="mt-3 break-all text-xs text-slate-400">
                  {verificationURL}
                </p>

                <button
                  type="button"
                  onClick={downloadQR}
                  className="mt-5 w-full rounded-xl bg-slate-800 px-5 py-3.5 font-bold text-white transition hover:bg-slate-700 sm:w-auto"
                >
                  Download QR Code
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-8 text-center">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} KAARWAA.N. All Rights Reserved.
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Certificate Verification Portal
          </p>
        </footer>
      </div>
    </main>
  );
}

// Certificate Detail Component
function Detail({ label, value }) {
  return (
    <div className="flex flex-col justify-between gap-1 border-b border-green-200 pb-3 sm:flex-row sm:gap-4">
      <span className="font-medium text-slate-500">
        {label}
      </span>

      <span className="break-words font-semibold text-slate-800 sm:text-right">
        {value || "Not available"}
      </span>
    </div>
  );
}
