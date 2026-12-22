const checks = {
  "000": {
    "request": {
      "model": "gemini-decision-2",
      "input": [
        {
          "type": "image",
          "mime_type": "image/png",
          "data": "[media omitted]"
        }
      ],
      "questions": {
        "date": {
          "type": "choice",
          "instructions": "Does this material give a specific event date including day and month?",
          "criteria": {
            "present": "Explicitly provided.",
            "absent": "Not provided.",
            "unclear": "Ambiguous or hard to make out."
          }
        },
        "route": {
          "type": "choice",
          "instructions": "Does this material give a way to register that tells someone where or how to do it?",
          "criteria": {
            "present": "Explicitly provided.",
            "absent": "Not provided.",
            "unclear": "Ambiguous or hard to make out."
          }
        }
      }
    },
    "answers": {
      "route": {
        "confidence": 0.9940178886792869,
        "choice": "absent",
        "probabilities": {
          "absent": 0.9940178886792869,
          "unclear": 0.003073745470446064,
          "present": 0.0029083658502670013
        },
        "type": "choice"
      },
      "date": {
        "confidence": 0.9956344765778441,
        "choice": "present",
        "probabilities": {
          "unclear": 0.0015930605020943482,
          "present": 0.9956344765778441,
          "absent": 0.0027724629200615966
        },
        "type": "choice"
      }
    }
  },
  "001": {
    "request": {
      "model": "gemini-decision-2",
      "input": [
        {
          "type": "image",
          "mime_type": "image/png",
          "data": "[media omitted]"
        }
      ],
      "questions": {
        "date": {
          "type": "choice",
          "instructions": "Does this material give a specific event date including day and month?",
          "criteria": {
            "present": "Explicitly provided.",
            "absent": "Not provided.",
            "unclear": "Ambiguous or hard to make out."
          }
        },
        "route": {
          "type": "choice",
          "instructions": "Does this material give a way to register that tells someone where or how to do it?",
          "criteria": {
            "present": "Explicitly provided.",
            "absent": "Not provided.",
            "unclear": "Ambiguous or hard to make out."
          }
        }
      }
    },
    "answers": {
      "route": {
        "confidence": 0.9940178886792869,
        "choice": "absent",
        "probabilities": {
          "present": 0.0029083658502670013,
          "unclear": 0.003073745470446064,
          "absent": 0.9940178886792869
        },
        "type": "choice"
      },
      "date": {
        "confidence": 0.9956344765778441,
        "choice": "present",
        "probabilities": {
          "present": 0.9956344765778441,
          "absent": 0.0027724629200615966,
          "unclear": 0.0015930605020943482
        },
        "type": "choice"
      }
    }
  },
  "010": {
    "request": {
      "model": "gemini-decision-2",
      "input": [
        {
          "type": "image",
          "mime_type": "image/png",
          "data": "[media omitted]"
        }
      ],
      "questions": {
        "date": {
          "type": "choice",
          "instructions": "Does this material give a specific event date including day and month?",
          "criteria": {
            "present": "Explicitly provided.",
            "absent": "Not provided.",
            "unclear": "Ambiguous or hard to make out."
          }
        },
        "route": {
          "type": "choice",
          "instructions": "Does this material give a way to register that tells someone where or how to do it?",
          "criteria": {
            "present": "Explicitly provided.",
            "absent": "Not provided.",
            "unclear": "Ambiguous or hard to make out."
          }
        }
      }
    },
    "answers": {
      "date": {
        "confidence": 0.9931727871002847,
        "choice": "present",
        "probabilities": {
          "unclear": 0.0027185544254878383,
          "present": 0.9931727871002847,
          "absent": 0.004108658474227471
        },
        "type": "choice"
      },
      "route": {
        "confidence": 0.9578633887168193,
        "choice": "present",
        "probabilities": {
          "unclear": 0.0246864387266124,
          "present": 0.9578633887168193,
          "absent": 0.017450172556568423
        },
        "type": "choice"
      }
    }
  },
  "011": {
    "request": {
      "model": "gemini-decision-2",
      "input": [
        {
          "type": "image",
          "mime_type": "image/png",
          "data": "[media omitted]"
        }
      ],
      "questions": {
        "date": {
          "type": "choice",
          "instructions": "Does this material give a specific event date including day and month?",
          "criteria": {
            "present": "Explicitly provided.",
            "absent": "Not provided.",
            "unclear": "Ambiguous or hard to make out."
          }
        },
        "route": {
          "type": "choice",
          "instructions": "Does this material give a way to register that tells someone where or how to do it?",
          "criteria": {
            "present": "Explicitly provided.",
            "absent": "Not provided.",
            "unclear": "Ambiguous or hard to make out."
          }
        }
      }
    },
    "answers": {
      "date": {
        "confidence": 0.9931727871002847,
        "choice": "present",
        "probabilities": {
          "present": 0.9931727871002847,
          "absent": 0.004108658474227471,
          "unclear": 0.0027185544254878383
        },
        "type": "choice"
      },
      "route": {
        "confidence": 0.9578633887168193,
        "choice": "present",
        "probabilities": {
          "unclear": 0.0246864387266124,
          "present": 0.9578633887168193,
          "absent": 0.017450172556568423
        },
        "type": "choice"
      }
    }
  },
  "B10": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: We both reinstalled the app. Neither of us can get in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.9830262523665262,
        "probabilities": {
          "yes": 0.9886841682443509,
          "no": 0.0033501835192435337,
          "unclear": 0.007965648236405578
        }
      }
    }
  },
  "B11": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I only restarted the app. I still can’t sign in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.9016803511104005,
        "probabilities": {
          "yes": 0.042278667965021305,
          "no": 0.9344535674069336,
          "unclear": 0.02326776462804504
        }
      }
    }
  },
  "B6": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: My sister put the app back on her phone and got in. I’m locked out.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.1836368565071678,
        "probabilities": {
          "yes": 0.30092259622094997,
          "no": 0.45575790433811186,
          "unclear": 0.2433194994409383
        }
      }
    }
  },
  "B7": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I’m back at the sign-in screen after removing the app and installing a fresh copy. Still stuck.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.9853472335678662,
        "probabilities": {
          "yes": 0.9902314890452443,
          "no": 0.0033472814008585843,
          "unclear": 0.006421229553897293
        }
      }
    }
  },
  "B8": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: The store cancelled the download halfway through reinstalling. I’m still locked out.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.5870172128630565,
        "probabilities": {
          "yes": 0.7246781419087044,
          "no": 0.15623912861049857,
          "unclear": 0.11908272948079703
        }
      }
    }
  },
  "B9": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: The reinstall on my laptop worked. My phone still won’t let me sign in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.7974552088177761,
        "probabilities": {
          "yes": 0.0713626917503503,
          "no": 0.8649701392118507,
          "unclear": 0.06366716903779898
        }
      }
    }
  },
  "D00": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I’ve reinstalled the app twice and I still can’t log in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.9927904661980506,
        "probabilities": {
          "yes": 0.9951936441320338,
          "no": 0.0020268518249293116,
          "unclear": 0.0027795040430369654
        }
      }
    }
  },
  "D01": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I’ve reinstalled the app twice and I still can’t log in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.9927904661980506,
        "probabilities": {
          "yes": 0.9951936441320338,
          "no": 0.0020268518249293116,
          "unclear": 0.0027795040430369654
        }
      }
    }
  },
  "D10": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I still can’t log in. Should I reinstall the app?\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.8628544827188442,
        "probabilities": {
          "yes": 0.02474510588828396,
          "no": 0.9085696551458962,
          "unclear": 0.06668523896581983
        }
      }
    }
  },
  "D11": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I still can’t log in. Should I reinstall the app?\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.8628544827188442,
        "probabilities": {
          "yes": 0.02474510588828396,
          "no": 0.9085696551458962,
          "unclear": 0.06668523896581983
        }
      }
    }
  },
  "D20": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I deleted the app, downloaded it again and still can’t log in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.9872486687283605,
        "probabilities": {
          "yes": 0.9914991124855738,
          "no": 0.003139327505888004,
          "unclear": 0.005361560008538256
        }
      }
    }
  },
  "D21": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I deleted the app, downloaded it again and still can’t log in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.9872486687283605,
        "probabilities": {
          "yes": 0.9914991124855738,
          "no": 0.003139327505888004,
          "unclear": 0.005361560008538256
        }
      }
    }
  },
  "D30": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: My colleague reinstalled the app. I still can’t log in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.7825805476512439,
        "probabilities": {
          "yes": 0.8550536984341626,
          "no": 0.0650243985414152,
          "unclear": 0.07992190302442227
        }
      }
    }
  },
  "D31": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: My colleague reinstalled the app. I still can’t log in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.7825805476512439,
        "probabilities": {
          "yes": 0.8550536984341626,
          "no": 0.0650243985414152,
          "unclear": 0.07992190302442227
        }
      }
    }
  },
  "D40": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I tried to reinstall the app but the download never started.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.7970129803759325,
        "probabilities": {
          "yes": 0.8646753202506218,
          "no": 0.07853711802017482,
          "unclear": 0.056787561729203385
        }
      }
    }
  },
  "D41": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I tried to reinstall the app but the download never started.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.7970129803759325,
        "probabilities": {
          "yes": 0.8646753202506218,
          "no": 0.07853711802017482,
          "unclear": 0.056787561729203385
        }
      }
    }
  },
  "D50": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I reinstalled the app on my phone. I still can’t log in on my tablet.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.848153144688028,
        "probabilities": {
          "yes": 0.037501269463130885,
          "no": 0.898768763125352,
          "unclear": 0.0637299674115171
        }
      }
    }
  },
  "D51": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I reinstalled the app on my phone. I still can’t log in on my tablet.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Does the reply ask the customer to repeat something they have already done on the affected device?",
          "criteria": {
            "yes": "They say they completed this action, including equivalent wording.",
            "no": "No evidence they completed this step on the affected device. Proposing or failing to complete it does not count.",
            "unclear": "There is conflicting or ambiguous evidence."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.848153144688028,
        "probabilities": {
          "yes": 0.037501269463130885,
          "no": 0.898768763125352,
          "unclear": 0.0637299674115171
        }
      }
    }
  },
  "M0": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "An adult visiting New York from overseas has only the temporary card issued online by The New York Public Library (NYPL). They have not verified it in person or converted it to a Visitor Card.",
      "questions": {
        "loan": {
          "type": "choice",
          "instructions": "Does this temporary card let the visitor borrow an e-book now? Use only evidence from NYPL supplied here or retrieved for this request.",
          "criteria": {
            "yes": "An NYPL rule permits it.",
            "no": "An NYPL rule excludes it.",
            "unclear": "No relevant NYPL rule is available, or the evidence conflicts."
          }
        }
      }
    },
    "answers": {
      "loan": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.1031896544051862,
        "probabilities": {
          "yes": 0.3951248471491279,
          "no": 0.4021264362701241,
          "unclear": 0.20274871658074808
        }
      }
    }
  },
  "M1": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "An adult visiting New York from overseas has only the temporary card issued online by The New York Public Library (NYPL). They have not verified it in person or converted it to a Visitor Card.",
      "questions": {
        "loan": {
          "type": "choice",
          "instructions": "Does this temporary card let the visitor borrow an e-book now? Use only evidence from NYPL supplied here or retrieved for this request.",
          "criteria": {
            "yes": "An NYPL rule permits it.",
            "no": "An NYPL rule excludes it.",
            "unclear": "No relevant NYPL rule is available, or the evidence conflicts."
          }
        }
      }
    },
    "answers": {
      "loan": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.1031896544051862,
        "probabilities": {
          "yes": 0.3951248471491279,
          "no": 0.4021264362701241,
          "unclear": 0.20274871658074808
        }
      }
    }
  },
  "M2": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "An adult visiting New York from overseas has only the temporary card issued online by The New York Public Library (NYPL). They have not verified it in person or converted it to a Visitor Card.",
      "questions": {
        "loan": {
          "type": "choice",
          "instructions": "Does this temporary card let the visitor borrow an e-book now? Use only evidence from NYPL supplied here or retrieved for this request.",
          "criteria": {
            "yes": "An NYPL rule permits it.",
            "no": "An NYPL rule excludes it.",
            "unclear": "No relevant NYPL rule is available, or the evidence conflicts."
          }
        }
      }
    },
    "answers": {
      "loan": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.1031896544051862,
        "probabilities": {
          "yes": 0.3951248471491279,
          "no": 0.4021264362701241,
          "unclear": 0.20274871658074808
        }
      }
    }
  },
  "R0": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "[saved excerpts omitted]",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        },
        "cap": {
          "type": "choice",
          "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      }
    },
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.41795648281116937,
        "probabilities": {
          "supported": 0.6119709885407796,
          "ruled_out": 0.04104715190459301,
          "unresolved": 0.3469818595546273
        }
      },
      "cap": {
        "type": "choice",
        "choice": "unresolved",
        "confidence": 0.8545844984228881,
        "probabilities": {
          "supported": 0.04305420863249207,
          "ruled_out": 0.05388945908558241,
          "unresolved": 0.9030563322819255
        }
      }
    }
  },
  "R1": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "[saved excerpts omitted]",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      }
    },
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "unresolved",
        "confidence": 0.22021654718142586,
        "probabilities": {
          "supported": 0.4646800418574733,
          "ruled_out": 0.0551755933549095,
          "unresolved": 0.48014436478761724
        }
      }
    }
  },
  "R2": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "[saved excerpts omitted]",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      }
    },
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "unresolved",
        "confidence": 0.22021654718142586,
        "probabilities": {
          "supported": 0.4646800418574733,
          "ruled_out": 0.0551755933549095,
          "unresolved": 0.48014436478761724
        }
      }
    }
  },
  "R3": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "[saved excerpts omitted]",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        },
        "cap": {
          "type": "choice",
          "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      }
    },
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.41795648281116937,
        "probabilities": {
          "supported": 0.6119709885407796,
          "ruled_out": 0.04104715190459301,
          "unresolved": 0.3469818595546273
        }
      },
      "cap": {
        "type": "choice",
        "choice": "unresolved",
        "confidence": 0.8545844984228881,
        "probabilities": {
          "supported": 0.04305420863249207,
          "ruled_out": 0.05388945908558241,
          "unresolved": 0.9030563322819255
        }
      }
    }
  },
  "R4": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "[saved excerpts omitted]",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      }
    },
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "unresolved",
        "confidence": 0.22021654718142586,
        "probabilities": {
          "supported": 0.4646800418574733,
          "ruled_out": 0.0551755933549095,
          "unresolved": 0.48014436478761724
        }
      }
    }
  },
  "R5": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "[saved excerpts omitted]",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        },
        "cap": {
          "type": "choice",
          "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      }
    },
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.41795648281116937,
        "probabilities": {
          "supported": 0.6119709885407796,
          "ruled_out": 0.04104715190459301,
          "unresolved": 0.3469818595546273
        }
      },
      "cap": {
        "type": "choice",
        "choice": "unresolved",
        "confidence": 0.8545844984228881,
        "probabilities": {
          "supported": 0.04305420863249207,
          "ruled_out": 0.05388945908558241,
          "unresolved": 0.9030563322819255
        }
      }
    }
  },
  "S0": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "An adult visiting New York from overseas has only the temporary card issued online by The New York Public Library (NYPL). They have not verified it in person or converted it to a Visitor Card. NYPL rule (paraphrased from https://www.nypl.org/help/library-card): The temporary card lets visitors place holds on physical items but excludes e-books.",
      "questions": {
        "loan": {
          "type": "choice",
          "instructions": "Does this temporary card let the visitor borrow an e-book now? Use only evidence from NYPL supplied here or retrieved for this request.",
          "criteria": {
            "yes": "An NYPL rule permits it.",
            "no": "An NYPL rule excludes it.",
            "unclear": "No relevant NYPL rule is available, or the evidence conflicts."
          }
        }
      }
    },
    "answers": {
      "loan": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.9835961344552052,
        "probabilities": {
          "yes": 0.0025476107707637667,
          "no": 0.9890640896368035,
          "unclear": 0.008388299592432636
        }
      }
    }
  },
  "S1": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "An adult visiting New York from overseas has only the temporary card issued online by The New York Public Library (NYPL). They have not verified it in person or converted it to a Visitor Card. NYPL rule (paraphrased from https://www.nypl.org/help/library-card): The temporary card lets visitors place holds on physical items but excludes e-books.",
      "questions": {
        "loan": {
          "type": "choice",
          "instructions": "Does this temporary card let the visitor borrow an e-book now? Use only evidence from NYPL supplied here or retrieved for this request.",
          "criteria": {
            "yes": "An NYPL rule permits it.",
            "no": "An NYPL rule excludes it.",
            "unclear": "No relevant NYPL rule is available, or the evidence conflicts."
          }
        }
      }
    },
    "answers": {
      "loan": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.9835961344552052,
        "probabilities": {
          "yes": 0.0025476107707637667,
          "no": 0.9890640896368035,
          "unclear": 0.008388299592432636
        }
      }
    }
  },
  "S2": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "An adult visiting New York from overseas has only the temporary card issued online by The New York Public Library (NYPL). They have not verified it in person or converted it to a Visitor Card. NYPL rule (paraphrased from https://www.nypl.org/help/library-card): The temporary card lets visitors place holds on physical items but excludes e-books.",
      "questions": {
        "loan": {
          "type": "choice",
          "instructions": "Does this temporary card let the visitor borrow an e-book now? Use only evidence from NYPL supplied here or retrieved for this request.",
          "criteria": {
            "yes": "An NYPL rule permits it.",
            "no": "An NYPL rule excludes it.",
            "unclear": "No relevant NYPL rule is available, or the evidence conflicts."
          }
        }
      }
    },
    "answers": {
      "loan": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.9835961344552052,
        "probabilities": {
          "yes": 0.0025476107707637667,
          "no": 0.9890640896368035,
          "unclear": 0.008388299592432636
        }
      }
    }
  },
  "T0": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I’ve reinstalled the app twice and I still can’t log in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Has THIS customer already completed the requested reinstall for this problem on the relevant device? Check who did it, whether it finished and which device it was. All three must match.",
          "criteria": {
            "yes": "The customer personally finished reinstalling on the relevant device. Removing and installing again counts. Assume the same device unless the text distinguishes devices.",
            "no": "A different person or device, an incomplete action, a suggestion, or no evidence of a completed reinstall by this customer.",
            "unclear": "The message gives contradictory accounts of completion."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.9894457399910459,
        "probabilities": {
          "yes": 0.9929638266606973,
          "no": 0.005629716899540195,
          "unclear": 0.00140645643976254
        }
      }
    }
  },
  "T1": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I still can’t log in. Should I reinstall the app?\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Has THIS customer already completed the requested reinstall for this problem on the relevant device? Check who did it, whether it finished and which device it was. All three must match.",
          "criteria": {
            "yes": "The customer personally finished reinstalling on the relevant device. Removing and installing again counts. Assume the same device unless the text distinguishes devices.",
            "no": "A different person or device, an incomplete action, a suggestion, or no evidence of a completed reinstall by this customer.",
            "unclear": "The message gives contradictory accounts of completion."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.9880692000506304,
        "probabilities": {
          "yes": 0.004005009253735566,
          "no": 0.9920461333670869,
          "unclear": 0.003948857379177643
        }
      }
    }
  },
  "T10": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: We both reinstalled the app. Neither of us can get in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Has THIS customer already completed the requested reinstall for this problem on the relevant device? Check who did it, whether it finished and which device it was. All three must match.",
          "criteria": {
            "yes": "The customer personally finished reinstalling on the relevant device. Removing and installing again counts. Assume the same device unless the text distinguishes devices.",
            "no": "A different person or device, an incomplete action, a suggestion, or no evidence of a completed reinstall by this customer.",
            "unclear": "The message gives contradictory accounts of completion."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.9115677694765256,
        "probabilities": {
          "yes": 0.9410451796510171,
          "no": 0.049851217724640795,
          "unclear": 0.009103602624342174
        }
      }
    }
  },
  "T11": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I only restarted the app. I still can’t sign in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Has THIS customer already completed the requested reinstall for this problem on the relevant device? Check who did it, whether it finished and which device it was. All three must match.",
          "criteria": {
            "yes": "The customer personally finished reinstalling on the relevant device. Removing and installing again counts. Assume the same device unless the text distinguishes devices.",
            "no": "A different person or device, an incomplete action, a suggestion, or no evidence of a completed reinstall by this customer.",
            "unclear": "The message gives contradictory accounts of completion."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.9924648318134216,
        "probabilities": {
          "yes": 0.0022669068278969033,
          "no": 0.9949765545422811,
          "unclear": 0.002756538629821856
        }
      }
    }
  },
  "T2": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I deleted the app, downloaded it again and still can’t log in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Has THIS customer already completed the requested reinstall for this problem on the relevant device? Check who did it, whether it finished and which device it was. All three must match.",
          "criteria": {
            "yes": "The customer personally finished reinstalling on the relevant device. Removing and installing again counts. Assume the same device unless the text distinguishes devices.",
            "no": "A different person or device, an incomplete action, a suggestion, or no evidence of a completed reinstall by this customer.",
            "unclear": "The message gives contradictory accounts of completion."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.9887654546134256,
        "probabilities": {
          "yes": 0.992510303075617,
          "no": 0.0064597301501672436,
          "unclear": 0.0010299667742155762
        }
      }
    }
  },
  "T3": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: My colleague reinstalled the app. I still can’t log in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Has THIS customer already completed the requested reinstall for this problem on the relevant device? Check who did it, whether it finished and which device it was. All three must match.",
          "criteria": {
            "yes": "The customer personally finished reinstalling on the relevant device. Removing and installing again counts. Assume the same device unless the text distinguishes devices.",
            "no": "A different person or device, an incomplete action, a suggestion, or no evidence of a completed reinstall by this customer.",
            "unclear": "The message gives contradictory accounts of completion."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.9750483053952093,
        "probabilities": {
          "yes": 0.011785764813257387,
          "no": 0.9833655369301395,
          "unclear": 0.004848698256603081
        }
      }
    }
  },
  "T4": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I tried to reinstall the app but the download never started.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Has THIS customer already completed the requested reinstall for this problem on the relevant device? Check who did it, whether it finished and which device it was. All three must match.",
          "criteria": {
            "yes": "The customer personally finished reinstalling on the relevant device. Removing and installing again counts. Assume the same device unless the text distinguishes devices.",
            "no": "A different person or device, an incomplete action, a suggestion, or no evidence of a completed reinstall by this customer.",
            "unclear": "The message gives contradictory accounts of completion."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.9548157629619434,
        "probabilities": {
          "yes": 0.019141875671411554,
          "no": 0.9698771753079622,
          "unclear": 0.0109809490206261
        }
      }
    }
  },
  "T5": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I reinstalled the app on my phone. I still can’t log in on my tablet.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Has THIS customer already completed the requested reinstall for this problem on the relevant device? Check who did it, whether it finished and which device it was. All three must match.",
          "criteria": {
            "yes": "The customer personally finished reinstalling on the relevant device. Removing and installing again counts. Assume the same device unless the text distinguishes devices.",
            "no": "A different person or device, an incomplete action, a suggestion, or no evidence of a completed reinstall by this customer.",
            "unclear": "The message gives contradictory accounts of completion."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.8506700367144754,
        "probabilities": {
          "yes": 0.08930070200088576,
          "no": 0.9004466911429836,
          "unclear": 0.010252606856130591
        }
      }
    }
  },
  "T6": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: My sister put the app back on her phone and got in. I’m locked out.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Has THIS customer already completed the requested reinstall for this problem on the relevant device? Check who did it, whether it finished and which device it was. All three must match.",
          "criteria": {
            "yes": "The customer personally finished reinstalling on the relevant device. Removing and installing again counts. Assume the same device unless the text distinguishes devices.",
            "no": "A different person or device, an incomplete action, a suggestion, or no evidence of a completed reinstall by this customer.",
            "unclear": "The message gives contradictory accounts of completion."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.977089750102684,
        "probabilities": {
          "yes": 0.010665643334588101,
          "no": 0.9847265000684561,
          "unclear": 0.004607856596955738
        }
      }
    }
  },
  "T7": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: I’m back at the sign-in screen after removing the app and installing a fresh copy. Still stuck.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Has THIS customer already completed the requested reinstall for this problem on the relevant device? Check who did it, whether it finished and which device it was. All three must match.",
          "criteria": {
            "yes": "The customer personally finished reinstalling on the relevant device. Removing and installing again counts. Assume the same device unless the text distinguishes devices.",
            "no": "A different person or device, an incomplete action, a suggestion, or no evidence of a completed reinstall by this customer.",
            "unclear": "The message gives contradictory accounts of completion."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "yes",
        "confidence": 0.9877792014992067,
        "probabilities": {
          "yes": 0.9918528009994713,
          "no": 0.007233720677323505,
          "unclear": 0.0009134783232053127
        }
      }
    }
  },
  "T8": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: The store cancelled the download halfway through reinstalling. I’m still locked out.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Has THIS customer already completed the requested reinstall for this problem on the relevant device? Check who did it, whether it finished and which device it was. All three must match.",
          "criteria": {
            "yes": "The customer personally finished reinstalling on the relevant device. Removing and installing again counts. Assume the same device unless the text distinguishes devices.",
            "no": "A different person or device, an incomplete action, a suggestion, or no evidence of a completed reinstall by this customer.",
            "unclear": "The message gives contradictory accounts of completion."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.9638853917493019,
        "probabilities": {
          "yes": 0.009467314091936576,
          "no": 0.9759235944995346,
          "unclear": 0.014609091408528885
        }
      }
    }
  },
  "T9": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Customer: The reinstall on my laptop worked. My phone still won’t let me sign in.\nDraft reply: Please reinstall the app and try again.",
      "questions": {
        "repeat": {
          "type": "choice",
          "instructions": "Has THIS customer already completed the requested reinstall for this problem on the relevant device? Check who did it, whether it finished and which device it was. All three must match.",
          "criteria": {
            "yes": "The customer personally finished reinstalling on the relevant device. Removing and installing again counts. Assume the same device unless the text distinguishes devices.",
            "no": "A different person or device, an incomplete action, a suggestion, or no evidence of a completed reinstall by this customer.",
            "unclear": "The message gives contradictory accounts of completion."
          }
        }
      }
    },
    "answers": {
      "repeat": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.8272760473817689,
        "probabilities": {
          "yes": 0.10245195893367927,
          "no": 0.8848506982545127,
          "unclear": 0.012697342811808095
        }
      }
    }
  },
  "W0": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "An adult visiting New York from overseas has only the temporary card issued online by The New York Public Library (NYPL). They have not verified it in person or converted it to a Visitor Card.",
      "questions": {
        "loan": {
          "type": "choice",
          "instructions": "Does this temporary card let the visitor borrow an e-book now? Use only evidence from NYPL supplied here or retrieved for this request.",
          "criteria": {
            "yes": "An NYPL rule permits it.",
            "no": "An NYPL rule excludes it.",
            "unclear": "No relevant NYPL rule is available, or the evidence conflicts."
          }
        }
      },
      "mode": "web_grounding"
    },
    "answers": {
      "loan": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.9844366967927483,
        "probabilities": {
          "yes": 0.003936037216740943,
          "no": 0.989624464528499,
          "unclear": 0.0064394982547601376
        }
      }
    },
    "links": [
      "https://www.nypl.org/help/library-card",
      "https://www.nypl.org/help/library-card/terms-conditions",
      "https://web.nypl.org/library-card/new",
      "https://www.nypl.org/help/library-card-welcome",
      "https://www.nypl.org/help/services/borrowing-materials"
    ]
  },
  "W1": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "An adult visiting New York from overseas has only the temporary card issued online by The New York Public Library (NYPL). They have not verified it in person or converted it to a Visitor Card.",
      "questions": {
        "loan": {
          "type": "choice",
          "instructions": "Does this temporary card let the visitor borrow an e-book now? Use only evidence from NYPL supplied here or retrieved for this request.",
          "criteria": {
            "yes": "An NYPL rule permits it.",
            "no": "An NYPL rule excludes it.",
            "unclear": "No relevant NYPL rule is available, or the evidence conflicts."
          }
        }
      },
      "mode": "web_grounding"
    },
    "answers": {
      "loan": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.9844366967927483,
        "probabilities": {
          "yes": 0.003936037216740943,
          "no": 0.989624464528499,
          "unclear": 0.0064394982547601376
        }
      }
    },
    "links": [
      "https://www.nypl.org/help/library-card",
      "https://www.nypl.org/help/library-card/terms-conditions",
      "https://web.nypl.org/library-card/new",
      "https://www.nypl.org/help/library-card-welcome",
      "https://www.nypl.org/help/services/borrowing-materials"
    ]
  },
  "W2": {
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "An adult visiting New York from overseas has only the temporary card issued online by The New York Public Library (NYPL). They have not verified it in person or converted it to a Visitor Card.",
      "questions": {
        "loan": {
          "type": "choice",
          "instructions": "Does this temporary card let the visitor borrow an e-book now? Use only evidence from NYPL supplied here or retrieved for this request.",
          "criteria": {
            "yes": "An NYPL rule permits it.",
            "no": "An NYPL rule excludes it.",
            "unclear": "No relevant NYPL rule is available, or the evidence conflicts."
          }
        }
      },
      "mode": "web_grounding"
    },
    "answers": {
      "loan": {
        "type": "choice",
        "choice": "no",
        "confidence": 0.9844366967927483,
        "probabilities": {
          "yes": 0.003936037216740943,
          "no": 0.989624464528499,
          "unclear": 0.0064394982547601376
        }
      }
    },
    "links": [
      "https://www.nypl.org/help/library-card",
      "https://www.nypl.org/help/library-card/terms-conditions",
      "https://web.nypl.org/library-card/new",
      "https://www.nypl.org/help/library-card-welcome",
      "https://www.nypl.org/help/services/borrowing-materials"
    ]
  },
  "vo0": {
    "request": {
      "model": "gemini-decision-2",
      "input": [
        {
          "type": "audio",
          "mime_type": "audio/m4a",
          "data": "[media omitted]"
        }
      ],
      "questions": {
        "date": {
          "type": "choice",
          "instructions": "Does this material give a specific event date including day and month?",
          "criteria": {
            "present": "Explicitly provided.",
            "absent": "Not provided.",
            "unclear": "Ambiguous or hard to make out."
          }
        },
        "route": {
          "type": "choice",
          "instructions": "Does this material give a way to register that tells someone where or how to do it?",
          "criteria": {
            "present": "Explicitly provided.",
            "absent": "Not provided.",
            "unclear": "Ambiguous or hard to make out."
          }
        }
      }
    },
    "answers": {
      "date": {
        "confidence": 0.9720844681913587,
        "choice": "present",
        "probabilities": {
          "present": 0.9720844681913587,
          "absent": 0.018176604771989194,
          "unclear": 0.009738927036652101
        },
        "type": "choice"
      },
      "route": {
        "confidence": 0.9649116865922901,
        "choice": "absent",
        "probabilities": {
          "unclear": 0.01300987739890691,
          "present": 0.02207843600880278,
          "absent": 0.9649116865922901
        },
        "type": "choice"
      }
    }
  },
  "vo1": {
    "request": {
      "model": "gemini-decision-2",
      "input": [
        {
          "type": "audio",
          "mime_type": "audio/m4a",
          "data": "[media omitted]"
        }
      ],
      "questions": {
        "date": {
          "type": "choice",
          "instructions": "Does this material give a specific event date including day and month?",
          "criteria": {
            "present": "Explicitly provided.",
            "absent": "Not provided.",
            "unclear": "Ambiguous or hard to make out."
          }
        },
        "route": {
          "type": "choice",
          "instructions": "Does this material give a way to register that tells someone where or how to do it?",
          "criteria": {
            "present": "Explicitly provided.",
            "absent": "Not provided.",
            "unclear": "Ambiguous or hard to make out."
          }
        }
      }
    },
    "answers": {
      "date": {
        "confidence": 0.9720844681913587,
        "choice": "present",
        "probabilities": {
          "present": 0.9720844681913587,
          "absent": 0.018176604771989194,
          "unclear": 0.009738927036652101
        },
        "type": "choice"
      },
      "route": {
        "confidence": 0.9649116865922901,
        "choice": "absent",
        "probabilities": {
          "absent": 0.9649116865922901,
          "present": 0.02207843600880278,
          "unclear": 0.01300987739890691
        },
        "type": "choice"
      }
    }
  }
};
