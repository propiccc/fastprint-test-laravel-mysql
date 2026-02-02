import React from 'react'
import { Check } from 'lucide-react'

const Stepper = ({ steps = [], currentStep = 0, onStepClick = null }) => {
  const isCompleted = (index) => currentStep > index
  const isActive = (index) => currentStep === index
  const isClickable = (index) => isCompleted(index) || isActive(index)

  return (
    <div className="w-full bg-white py-6 sm:py-8 mb-8 sm:mb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Desktop View */}
        <div className="hidden md:flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.number} className="relative flex flex-col items-center flex-1">
              {/* Connector Line - Full width from edge to edge */}
              {index !== steps.length - 1 && (
                <div
                  className={`
                    absolute left-1/2 top-[22px] w-full h-[2px]
                    ${isCompleted(index) ? 'bg-blue-500' : 'bg-gray-300'}
                    transition-all duration-300
                  `}
                />
              )}

              {/* Step Button */}
              <button
                onClick={() => isClickable(index) && onStepClick?.(index)}
                disabled={!isClickable(index)}
                className={`
                  w-11 h-11 z-10 rounded-full flex items-center justify-center
                  text-sm font-semibold transition-all duration-200
                  ${
                    isCompleted(index)
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50'
                      : isActive(index)
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50'
                      : 'bg-gray-300 text-gray-500'
                  }
                  ${isClickable(index) ? 'cursor-pointer hover:scale-110' : 'cursor-not-allowed'}
                `}
              >
                {isCompleted(index) ? <Check className="w-5 h-5" /> : step.number}
              </button>

              {/* Label */}
              <span
                className={`
                  mt-3 text-xs sm:text-sm font-medium text-center whitespace-nowrap
                  ${isActive(index) || isCompleted(index) ? 'text-blue-400' : 'text-gray-500'}
                `}
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>

        {/* Mobile View */}
        <div className="md:hidden">
          {/* Progress Bar */}
          <div className="relative mb-6">
            <div className="h-1 bg-gray-300 rounded-full">
              <div
                className="h-1 bg-blue-500 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
              />
            </div>
          </div>

          {/* Current Step Display */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`
                  w-12 h-12 rounded-full flex items-center justify-center
                  font-bold text-base shadow-lg
                  ${
                    isCompleted(currentStep)
                      ? 'bg-blue-500 text-white shadow-blue-500/50'
                      : 'bg-blue-500 text-white shadow-blue-500/50'
                  }
                `}
              >
                {isCompleted(currentStep) ? <Check className="w-6 h-6" /> : steps[currentStep]?.number}
              </div>

              <div>
                <div className="text-xs text-gray-400 mb-1">
                  Langkah {currentStep + 1} dari {steps.length}
                </div>
                <div className="text-sm sm:text-base font-semibold text-blue-400">
                  {steps[currentStep]?.label}
                </div>
              </div>
            </div>

            {/* Step Indicator Dots */}
            <div className="flex gap-1.5">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`
                    w-2 h-2 rounded-full transition-all duration-200
                    ${
                      isCompleted(index) || isActive(index)
                        ? 'bg-blue-500 w-6'
                        : 'bg-gray-300'
                    }
                  `}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Stepper
