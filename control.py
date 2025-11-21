import gpiozero

class Control:
    def __init__(self, pin, name, normally_open=False):
        self.pin = pin #if isinstance(pin, gpiozero.Pin) else gpiozero.Servo(pin)
        self.name = name
        self._open = normally_open
        self.normally_open = normally_open

    @property
    def open(self):
        return self._open 
    
    @open.setter
    def open(self, status):
        self._open = status
        if self.normally_open:
            self.pin.min()
        else:
            self.pin.max()