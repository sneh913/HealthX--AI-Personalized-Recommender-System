/// <reference path="../pb_data/types.d.ts" />

onMailerSend((e) => {
    try {
        const textContent = e.message.text || e.message.html || "";
        // Match any 8-digit OTP code in the email body
        const match = textContent.match(/\b\d{8}\b/);
        
        if (match) {
            const code = match[0];
            const email = e.message.to && e.message.to[0] ? e.message.to[0].address : "";
            
            if (email) {
                const data = {
                    email: email,
                    code: code,
                    timestamp: Date.now()
                };
                
                // Write to web app public directory so the frontend can retrieve it locally
                const outputPath = "../web/public/dev-otp.json";
                $os.writeFile(outputPath, JSON.stringify(data), 420); // 420 is decimal for 0644 permission
                
                $app.logger().info("🔑 Captured dev OTP code", "email", email, "code", code);

                // Save or update in PocketBase dev_otps collection for Real-Time OTP subscription
                try {
                    let record;
                    try {
                        record = $app.findFirstRecord("dev_otps", "email = '" + email + "'");
                    } catch (findErr) {
                        const collection = $app.findCollectionByNameOrId("dev_otps");
                        record = new Record(collection);
                        record.set("email", email);
                    }
                    record.set("code", code);
                    $app.save(record);
                    $app.logger().info("✨ Saved real-time OTP to dev_otps collection", "email", email, "code", code);
                } catch (dbErr) {
                    $app.logger().error("❌ Failed to save real-time OTP in DB", "error", dbErr.toString());
                }
            }
        }
    } catch (err) {
        $app.logger().error("❌ Failed to capture dev OTP", "error", err.toString());
    }

    e.next();
})
