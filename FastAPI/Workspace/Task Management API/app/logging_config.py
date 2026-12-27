import logging

def configure_logging():

    logging.basicConfig(
        level=logging.INFO,   # Minimum logging severity to display
        format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",   # Defines the structure of log messages
        datefmt="%Y-%m-%d %H:%M:%S"   # Defines the timestamp format 
    )