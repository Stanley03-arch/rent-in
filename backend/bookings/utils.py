import random
import string
import time

def simulate_mpesa_stk_push(phone_number, amount):
    """
    Simulates an M-Pesa STK Push.
    Returns a mock transaction code if successful.
    """
    # Simulate network delay
    # time.sleep(1) 
    
    # Simple validation
    if not phone_number.startswith('+254') and len(phone_number) < 10:
        return {"success": False, "message": "Invalid phone number"}
    
    # Mock success (90% success rate for simulation)
    if random.random() > 0.1:
        # Generate random transaction code e.g., QXJ89...
        code = 'S' + ''.join(random.choices(string.ascii_uppercase + string.digits, k=9))
        return {
            "success": True, 
            "message": "Success. Request accepted for processing.",
            "transaction_code": code
        }
    else:
        return {"success": False, "message": "Request failed. System busy."}
